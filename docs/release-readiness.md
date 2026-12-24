# Release readiness

## Automated checks

- `Verify site`: lint, type-check, build, `check:site`, form contract tests and
  the production form configuration check with dummy variables.
- `Browser smoke test`: navigation, office tabs, FAQ and home page tabs in
  Chromium against the production build.
- `Deploy to GitHub Pages`: publishes `main` after building and checking it under
  the Pages subpath.

## Before launch

1. GitHub Pages hosts the preview. For working forms, deploy to a host that can
   run Node; a static host cannot serve `/api/*`.
2. Set an HTTPS `FORM_WEBHOOK_URL` and a server-only `FORM_WEBHOOK_TOKEN`, add
   rate limiting at the edge, and confirm delivery with a real submission from
   each form.
3. Replace placeholder copy, social profile links and contact details.
4. Confirm the licence of the photographs and logos in `public/assets`.
5. Check keyboard and screen reader use beyond the Chromium smoke test.
6. Check metadata and performance on the deployed origin.
