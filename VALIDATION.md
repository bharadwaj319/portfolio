# Portfolio validation

GitHub Pages migration prepared on 19 October 2026.

- Eight project/dossier routes, home, project index, skills, profile and asset register render in English and German.
- JavaScript syntax, discipline/context/software filters, combined filters, empty state, reset, direct links, filtered return navigation, invalid routes, language persistence and escaped search input are covered by deterministic checks.
- Structural checks cover heading and ID uniqueness, route targets, skill anchors, input labels and filter state attributes across 33 rendered documents.
- All static assets are local; the portfolio has no third-party runtime dependencies or analytics.
- Project descriptions preserve their evidence boundaries and missing-asset lists.
- Canonical and sharing metadata use the GitHub Pages address.
- The publishing folder is generated from dist/ and verified byte-for-byte by scripts/prepare-pages.mjs. Relative asset paths and hash-based navigation support the /portfolio/ project path.

Run the validation commands listed in README.md.

The automated checks run outside a real browser. Live browser rendering, viewport checks, and deployment verification are pending until GitHub Pages can be enabled. The current account requires a public repository or a plan upgrade to enable Pages; no plan purchase has been made.
