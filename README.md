# Bharadwaj Devarakonda — Engineering Portfolio

**Website:** https://bharadwaj319.github.io/portfolio/

A bilingual, responsive portfolio for geotechnical, mechanical and mining engineering. Includes dedicated discipline sections with conceptual illustrations, eight documented professional, academic and practice projects; field and experience filters; software search; shareable project details; skills, background and contact.

Each discipline includes an interactive mathematical teaching demonstration: a Gaussian settlement trough, simplified linear-elastic cantilever, and indicative wheel-loader throughput. All inputs are hypothetical and the outputs are not measured field data, engineering design checks, verified calculations for real projects, or capacity guarantees.

## Run locally
```sh
python3 -m http.server 8000 --directory docs
```

Open http://localhost:8000.

## Edit
Edit files in `dist/`. The `docs/` folder is the publication copy.
```sh
node scripts/prepare-pages.mjs
node validate.mjs
python validation/structure.py
```

The portfolio has no external runtime dependencies or analytics. Images are conceptual illustrations rather than actual project documents or photographs.

## Publish
Settings → Pages → Deploy from a branch → main → /docs.
