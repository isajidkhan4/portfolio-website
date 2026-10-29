# Follex Web Solutions — GitHub Pages Website

A responsive, multi-page agency website built with plain HTML, CSS and JavaScript. No build step or paid hosting is required.

## Files

- `index.html` — agency homepage
- `services.html` — service details
- `projects.html` — portfolio / case-study summaries
- `about.html` — agency positioning and founder introduction
- `contact.html` — project enquiry form
- `style.css` — shared design system and responsive styling
- `script.js` — mobile navigation, reveal effects, current year and email form
- `resume.pdf` — optional legacy asset from the previous personal portfolio (not linked by the new site)

## Before publishing

1. Open `script.js`.
2. Replace `YOUR_EMAIL_ADDRESS_HERE` with an email address you control, for example `hello@your-real-domain.com`.
3. Review `projects.html`: verify each live link, your role in each project, current project status, and permission to display client work.
4. Replace the CSS-built illustrative project previews with approved screenshots if available.
5. Confirm the Founder bio, service scope, and all public business contact details.
6. Add a favicon and social preview image if you have branded assets.

### Contact form limitation

GitHub Pages is static hosting. The included form validates required fields and opens the visitor's default email application with a prefilled message. It does **not** submit directly to a server and will not work as intended until `CONTACT_EMAIL` is configured in `script.js`.

If you want direct online submissions without relying on the visitor's email app, connect a hosted form service or build a backend later. Review the provider's privacy terms before using one.

## Deploy to GitHub Pages

Repository: `https://github.com/isajidkhan4/portfolio-website`

1. Download and unzip this project.
2. In the repository on GitHub, choose **Add file → Upload files**.
3. Upload the contents of this folder (the HTML files, `style.css`, `script.js`, and this README) to the repository root. Do not upload the containing folder as an extra nested directory.
4. Commit the changes to the `main` branch. If GitHub shows a conflict or if you prefer a local workflow, clone the repository and copy these files into its root, then commit and push.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch `main` and folder `/(root)`, then save.
8. Wait for the Pages deployment to finish. Your expected URL is:

   `https://isajidkhan4.github.io/portfolio-website/`

9. Open the published URL and test every page and contact-form behavior on mobile and desktop.

## Local preview

You can open `index.html` directly in a browser for a quick preview. For a more realistic local server, run this command in the project directory if Python is installed:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Notes

- The Google Fonts import requires an internet connection; system fallback fonts are included.
- The project previews are built with CSS shapes, so no third-party image assets are needed for the initial version.
- Review all content and claims before publishing. Do not add unverified metrics, testimonials or client endorsements.
