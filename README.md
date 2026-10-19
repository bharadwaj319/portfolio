# Bharadwaj Devarakonda — Engineering Portfolio

An interactive engineering portfolio built with HTML, CSS and vanilla JavaScript for GitHub Pages.

## Portfolio

GitHub Pages address after publication: **https://bharadwaj319.github.io/portfolio/**

The portfolio preserves the editorial design, responsive layouts, English/German content and discipline navigation. It covers mining and geotechnics alongside CAD, FEM/simulation, GIS, mine planning and ground-movement research.

## Features

- Eight project and practice-dossier pages
- Discipline, experience-context and software-search filters
- Skills navigation, professional background and education
- English and German language switching
- Clear scope boundaries and missing-asset lists
- Keyboard focus styles and reduced-motion support
- No third-party runtime dependencies or analytics

All engineering content is based on supplied CVs and project descriptions. Original CAD models, FE results, GIS maps and thesis workbooks are flagged as missing where they have not been provided.

## Publish on GitHub Pages

The `docs/` folder contains the complete ready-to-publish website. Once repository visibility supports GitHub Pages, configure:

1. Repository Settings → Pages
2. Source: **Deploy from a branch**
3. Branch: **main**
4. Folder: **/docs**
5. Save

GitHub publishes the website directly from this repository. The `.nojekyll` file keeps the static HTML, CSS and JavaScript unchanged.

## Run locally

With Python 3:

```sh
python -m http.server 8000 --directory docs
```

Open http://localhost:8000 in your browser.

## Edit and regenerate

- `dist/data.js`: projects, disciplines and missing-asset lists
- `dist/script.js`: navigation, views, translations and interactions
- `dist/style.css`: design and responsive layouts
- `dist/index.html`: page shell and sharing metadata

After editing, regenerate the publishing folder and commit both the source and generated files:

```sh
node scripts/prepare-pages.mjs
```

## Validate

JavaScript checks require Node.js. Structural checks require Python and lxml.

```sh
node --check dist/data.js
node --check dist/script.js
node validate.mjs
python validation/structure.py
node scripts/prepare-pages.mjs
```

See VALIDATION.md for verification coverage and remaining checks.
