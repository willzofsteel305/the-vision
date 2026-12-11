# the-vision

Static pharmacy-themed website for **The Vision Pharmacy**, built with HTML, CSS, and vanilla JavaScript for GitHub Pages.

## Structure

- `index.html`, `about.html`, `projects.html`, `contact.html` — site pages
- `404.html` — custom not-found page for GitHub Pages
- `assets/css/` — shared styling and the pharmacy theme
- `assets/js/` — shared and page-specific scripts (`main.js`, `scroll.js`, `projects.js`, `contact.js`)
- `assets/images/` — favicon, profile, and social preview image assets
- `data/projects.json` — source of truth for project cards

## Local usage

This is a static site, so you can run it with any static file server.

Example:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Updating care information

Edit the static cards in `projects.html` to update the care and wellness information.

## Contact form behavior

`contact.html` lets visitors choose either inbox and prepares an email draft (no backend required):

- validates required fields client-side
- includes a honeypot field + minimum submit delay as lightweight spam protection
- opens Gmail compose with the selected address, subject, and message (or falls back to the visitor's default email app)
- lists both email addresses as direct `mailto:` links
- shows success/error status text in-page

## Deployment notes

- Built for GitHub Pages relative paths.
- Keep images inside `assets/images/`.
- The site uses relative paths for GitHub Pages.

## Quick manual QA checklist

- Verify all footer links resolve (no `#` placeholders)
- Verify care page content and internal links
- Verify contact form validation and status feedback
- Verify `404.html` renders on unknown routes
