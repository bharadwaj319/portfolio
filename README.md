# Bharadwaj Devarakonda — Engineering Portfolio

**Website:** https://bharadwaj319.github.io/portfolio/

A bilingual, responsive portfolio for geotechnical, mechanical and mining engineering. Includes eight documented professional, academic and practice projects; field and experience filters; software search; shareable project details; skills, background and contact.

The project narratives distinguish professional work from academic research and software training. Original project data and numerical results are not fabricated. The quarry image and technical card illustrations are conceptual, not photographs or outputs of the documented projects.

## Run locally
```sh
python3 -m http.server 8000 --directory docs
```

Open http://localhost:8000.

## Edit
Edit the files in `dist/`. The `docs/` folder is the publication copy.
```sh
node scripts/prepare-pages.mjs
node validate.mjs
python validation/structure.py
```

## Publish
Settings → Pages → Deploy from a branch → main → /docs. The website has no external runtime dependencies or analytics.
