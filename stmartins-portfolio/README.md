# ST. Martins Agbi-Benson — Portfolio

A responsive personal portfolio built with plain HTML, CSS, and JavaScript. The design uses the requested charcoal, black, cyan, navy, electric blue, and white palette with restrained glass panels and cinematic lighting.

## Run locally

No build tools or package installation are required. From this directory, run: python -m http.server 5500

Then visit http://localhost:5500.

## Update personal details and projects

Edit script.js:

- Update the siteConfig object for GitHub, email, WhatsApp, and the contact form endpoint.
- Change projects to add, edit, or remove project cards. Leave repoUrl empty until a real repository URL is available.
- Add entries to featuredRepositories to pin selected GitHub repositories. Leave it empty to load the latest public repositories from the GitHub API.
- Replace portfolio-portrait.jpg to change the profile photograph.

The WhatsApp number is stored in local format and converted to an international wa.me link by the page. The current number is configured as 09163130149.

## Contact form

The form validates its fields in the browser. With formEndpoint empty, it prepares a message in the visitor's configured email app; the visitor must send the message there. To accept submissions directly on the website, set formEndpoint to a JSON-compatible form service endpoint. The site reports an error if that service rejects the request.

## Deploy to Render

1. Connect the repository to a Render Static Site.
2. Set the root directory to the folder containing index.html.
3. Leave the build command blank and set the publish directory to the current folder.
4. Deploy. render.yaml includes the static-site headers.

## Content notes

- No employment history, education, certifications, testimonials, or statistics have been invented.
- Project repository links are left unconfigured until direct URLs are supplied.
- The GitHub contribution history links to the profile; the repository cards use GitHub's public API and show a loading or error state if it is unavailable.
- No CV link or download is included.
