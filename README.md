# praesidiumgrc.com

The website for Praesidium GRC, LLC: one static page served by GitHub Pages, with no build step.

- `index.html`: the page.
- `site.css`, `site.js`: styles, and the script that renders the service cards and engagement steps from the `svc` and `steps` arrays.
- `fonts/`: Inter and Source Serif 4 (Latin subset), self-hosted under the SIL Open Font License (see the `OFL-*.txt` files).
- `img/`, favicons, `site.webmanifest`: brand assets.
- `.well-known/security.txt`: how to report a security issue. Renew its `Expires` date before 1 December 2027.
- `.nojekyll`: makes Pages serve `.well-known/` as is.

The page's Content-Security-Policy allows only files from this site, so keep CSS and JavaScript in their files rather than inline, and don't load anything from another domain.

To preview, serve the folder (for example `python3 -m http.server`) and open http://localhost:8000.
