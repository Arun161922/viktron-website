# VIKTRON Brand Assets

Drop your official VIKTRON logo files here (without modifying their design):

- `viktron-logo.png` (or `viktron-logo.svg`) — primary horizontal/full logo for light backgrounds
- `viktron-logo-light.png` (or `viktron-logo-light.svg`) — optional light/white variant for dark navy backgrounds (header when transparent over hero, loading screen, footer)
- `viktron-favicon.png` (optional) — update `<link rel="icon">` in `index.html`

Then set the exact paths inside `src/config/company.ts` under `logo.primarySrc` and `logo.lightSrc`.

Until a file is supplied here, the site displays a temporary geometric placeholder emblem (`ViktronLogo` fallback) so every page renders cleanly with zero broken images.

