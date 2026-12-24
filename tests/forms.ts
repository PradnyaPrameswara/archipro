#!/usr/bin/env node
/**
 * Integration contract against a real Astro development server with a local
 * webhook simulator. No real accounts, outbound email, or live backend needed.
 */
import assert from "node:assert/strict";
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

interface Delivery {
  method: string | undefined;
  token: string | undefined;
  body: { type: string };
}

interface AstroProcess {
  child: ChildProcess;
  logs: () => string;
}

type Fields = Record<string, string>;

let failNext = false;

const deliveries: Delivery[] = [];

const receiver = createServer(async (request, response) => {
  const parts: Buffer[] = [];

  for await (const part of request) parts.push(part);

  const body = JSON.parse(Buffer.concat(parts).toString("utf8"));

  deliveries.push({
    method: request.method,
    token: request.headers.authorization,
    body,
  });

  if (failNext) {
    failNext = false;
    response.writeHead(500).end("Receiver unavailable");

    return;
  }

  response.writeHead(202).end("Accepted");
});

receiver.listen(0, "127.0.0.1");

await once(receiver, "listening");

// SAFETY: a server listening on a TCP port reports an AddressInfo, not a pipe name.
const { port: receiverPort } = receiver.address() as AddressInfo;

const endpoint = "http://127.0.0.1:" + receiverPort;

function startAstro(port: number, webhook: string): AstroProcess {
  const env = {
    ...process.env,
    FORM_WEBHOOK_URL: webhook,
    FORM_WEBHOOK_TOKEN: "test-token",
    // Astro detaches `astro dev` when it detects a coding agent, which would
    // leave this script without a server to control. This skips the detection.
    ASTRO_DEV_BACKGROUND: "1",
  };

  // On Windows npm is a .cmd shim, which Node's spawn cannot execute without
  // a shell (EINVAL). Invoke cmd.exe directly instead of shell: true to avoid
  // the DEP0190 warning; CI (Linux) keeps the plain npm path.
  const isWindows = process.platform === "win32";

  const child = spawn(
    isWindows ? "cmd.exe" : "npm",
    isWindows
      ? ["/c", "npm", "run", "dev", "--", "--host", "127.0.0.1", "--port", String(port)]
      : ["run", "dev", "--", "--host", "127.0.0.1", "--port", String(port)],
    {
      cwd: appRoot,
      env,
      detached: !isWindows,
      stdio: ["ignore", "ignore", "pipe"],
    },
  );

  let output = "";

  child.stderr?.on("data", (data) => {
    output += String(data).slice(0, 500);
  });

  return { child, logs: () => output.slice(-1000) };
}

function stopAstro({ child }: AstroProcess) {
  if (!child.pid) return;

  try {
    if (process.platform === "win32") {
      // Killing the cmd shell alone leaves the Node grandchild running.
      spawnSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    } else {
      process.kill(-child.pid, "SIGTERM");
    }
  } catch {
    // Process already exited.
  }
}

async function ready(base: string, logs: () => string) {
  for (let attempt = 0; attempt < 360; attempt += 1) {
    try {
      const response = await fetch(base + "/api/contact", { method: "GET" });

      if (response.status === 405) return;
    } catch {
      // Server has not started listening yet.
    }

    await delay(250);
  }

  throw new Error("Astro did not become ready: " + logs());
}

async function send(base: string, route: string, fields: Fields) {
  const response = await fetch(base + route, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });

  const body: { ok: boolean; accepted?: boolean } = await response.json();

  return { status: response.status, body };
}

const contact = {
  "First Name": "Example", "Last Name": "Visitor", Email: "person@example.test",
  Phone: "", Service: "", Message: "A test enquiry",
};

const quote = {
  Name: "Example Visitor", "First Name": "Example", "Last Name": "Visitor",
  Email: "person@example.test", Phone: "123456", Company: "Test Co",
  Location: "", Service: "Architectural design",
};

const submissions: { route: string; fields: Fields; kind: string }[] = [
  { route: "/api/contact", fields: contact, kind: "contact" },
  { route: "/api/quote", fields: quote, kind: "quote" },
  { route: "/api/subscribe", fields: { email: "person@example.test" }, kind: "subscribe" },
];

let configured: AstroProcess | undefined;

let unconfigured: AstroProcess | undefined;

try {
  configured = startAstro(4537, endpoint);

  const base = "http://127.0.0.1:4537";

  await ready(base, configured.logs);

  for (const route of ["/api/contact", "/api/quote", "/api/subscribe"]) {
    assert.equal((await fetch(base + route)).status, 405);
    assert.equal((await send(base, route, {})).status, 400);
  }

  for (const { route, fields, kind } of submissions) {
    const result = await send(base, route, fields);

    assert.equal(result.status, 200, route + ": expected a successful receiver acknowledgement");
    assert.equal(result.body.accepted, true);
    assert.equal(deliveries.at(-1)?.body.type, kind);
    assert.equal(deliveries.at(-1)?.token, "Bearer test-token");
  }

  // Spam traps report a generic success without forwarding any personal data.
  for (const { route, fields } of submissions) {
    const before = deliveries.length;
    const result = await send(base, route, { ...fields, website: "spam.example" });

    assert.equal(result.status, 200);
    assert.equal(deliveries.length, before, route + ": trapped submission was forwarded");
  }

  const beforeInvalid = deliveries.length;
  const oversized = await send(base, "/api/contact", { ...contact, Message: "x".repeat(40_000) });

  assert.equal(oversized.status, 400);
  assert.equal(deliveries.length, beforeInvalid);

  const invalidEmail = await send(base, "/api/subscribe", { email: "x".repeat(260) + "@example.test" });

  assert.equal(invalidEmail.status, 400);
  assert.equal(deliveries.length, beforeInvalid);

  const forgedOrigin = await fetch(base + "/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://example.invalid" },
    body: JSON.stringify(contact),
  });

  assert.equal(forgedOrigin.status, 400);

  const wrongType = await fetch(base + "/api/contact", {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(contact),
  });

  assert.ok([400, 403].includes(wrongType.status), "non-JSON form request must be rejected");

  failNext = true;

  const rejected = await send(base, "/api/contact", contact);

  assert.equal(rejected.status, 502);
  assert.equal(rejected.body.ok, false);

  // Astro places a workspace dev-server lock: run the no-webhook case
  // sequentially rather than starting two dev servers in one workspace.
  stopAstro(configured);

  configured = undefined;

  await delay(1500);

  unconfigured = startAstro(4538, "");

  const emptyBase = "http://127.0.0.1:4538";

  await ready(emptyBase, unconfigured.logs);

  const missing = await send(emptyBase, "/api/subscribe", { email: "person@example.test" });

  assert.equal(missing.status, 503);
  assert.equal(missing.body.ok, false);

  console.log("PASS bounded validation, spam trap, webhook acknowledgement, receiver failure, unavailable configuration");
} finally {
  if (configured) stopAstro(configured);

  if (unconfigured) stopAstro(unconfigured);
  receiver.close();
}
