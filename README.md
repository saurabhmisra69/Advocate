# saurabhmisra.in

Always fetch the latest version of this repository before changing anything.

- `index.html`, `hi/`, `profile/`, `faq/`, `contact/`, `written-legal-opinion/`, `strategic-litigation/`, `consultation-form/`, `request-a-meeting/`, `disclaimer/`, `articles/index.html`, `articles/hi/`, `site.css`, `sitemap.xml` and `robots.txt` are built. Do not edit them by hand and do not replace them with a one-page site.
- To change them, edit `tools/site.html` (English, with the Hindi in `data-hi`), or the titles and descriptions in `tools/build.py`, then run `python3 tools/build.py`.
- Articles are separate files: `articles/<name>/index.html` and `articles/<name>/hi/index.html`. For a new article, add both files and its card in `tools/site.html`, then run the build.
