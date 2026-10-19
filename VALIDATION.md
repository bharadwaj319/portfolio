# Portfolio validation

Validated 19 October 2026.

- Eight project/dossier routes, home, project index, skills, profile and asset register render in English and German.
- JavaScript syntax, discipline/context/software filters, combined filters, empty state, reset, direct links, filtered return navigation, invalid routes, language persistence and escaped search input passed deterministic runtime checks.
- Rendered-document checks cover heading/ID structure, internal route destinations, skill anchors, input labels and filter button state attributes.
- All assets are local. No external analytics, image services, embeds or GitHub URLs are included.
- Missing original files and scope boundaries are identified for every entry. The SolidWorks course overview and later generated thesis guidance are not represented as original design/research evidence.
- The owner explicitly selected public website access on 19 October 2026. Publication metadata and the header were updated for that audience. The GitHub repository remains private; this export synchronises the public-site source and documentation without changing repository visibility.

Run `node --check dist/data.js`, `node --check dist/script.js`, `node validate.mjs`, then `python validation/structure.py` from the checkout. Structural checks use lxml.

Limit: this environment has no supported control-browser skill. No preview server was started, and browser-based rendering, mobile visual QA and real-browser keyboard testing were not performed. Responsive CSS, focus styles, reduced-motion handling, labels and application logic were checked in source and deterministic tests. Deployment is verified separately by Sites.
