# ST.MARTINS AGBI-BENSON — Portfolio

A responsive personal portfolio built with plain HTML, CSS, and JavaScript. Its visual direction pairs the existing dark portfolio palette, Cognify-inspired Space Grotesk hero lettering, scroll-driven project imagery, and stacked project cards with ST.MARTINS AGBI-BENSON portfolio content.

## Run locally

No build tools or package installation are required.

From this directory, run:

```powershell
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Deploy to Render

1. Push this folder to a GitHub repository.
2. In Render, choose **New + → Static Site** and connect the repository.
3. Set **Root Directory** to the folder containing `index.html` if this is inside a larger repository.
4. Leave the build command blank (or use `echo "No build required"` if required by the dashboard).
5. Set **Publish Directory** to `.`.
6. Deploy.

The included `render.yaml` describes the static site service for Render Blueprint deployment.

## Before publishing

- Confirm that the WhatsApp, Instagram, Gmail, and GitHub links are correct.
- The project links currently point to the GitHub profile, not individual repository URLs. Replace them with direct repository links when ready.
- Review all descriptions to ensure they reflect the current state of each project.

## Files

- `index.html` — page content and structure
- `styles.css` — responsive visual design
- `script.js` — mobile navigation and current year
- `render.yaml` — Render static site configuration
