# Bharadwaj Devarakonda — Engineering Portfolio

Interactive engineering portfolio covering mining, geotechnics, CAD, FEM/simulation, GIS and ground-movement research.

## Website

The public interactive website is hosted at:
https://bharadwaj-devarakonda-portfolio.legendbharadwaj.chatgpt.site

This private repository stores the source of the public website hosted on Sites. GitHub Pages has not been enabled.

## Contents

- Eight project and practice-dossier pages
- Discipline, context and software-search filters
- Skills navigation and a professional profile
- English and German content
- An asset register identifying missing original project files

All personal and engineering content is based on supplied CVs and descriptions. Training and documented skills are distinguished from completed professional projects. No original CAD models, FE results, GIS datasets or thesis workbooks are fabricated.

## Run locally

No build step or package installation is needed. With Python 3:

```sh
python -m http.server 8000 --directory dist
```

Open http://localhost:8000 in your browser.

## Validate

JavaScript checks require Node.js. Structural checks require Python and lxml.

```sh
node --check dist/data.js
node --check dist/script.js
node validate.mjs
python validation/structure.py
```

See VALIDATION.md for test coverage and the browser-QA limitation recorded during creation.

## Edit

- `dist/data.js`: project descriptions, disciplines and missing-asset lists
- `dist/script.js`: views, navigation, translations and interactions
- `dist/style.css`: layout and responsive styling
- `dist/index.html`: application shell

The export excludes Sites deployment identity, access settings, credentials and Git history. Keep this repository private unless the owner explicitly approves a visibility change.
