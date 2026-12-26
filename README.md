# saurabhmisra.in

Always fetch the latest version of this repository before changing anything.

- `index.html`, `hi/`, `profile/`, `faq/`, `contact/`, `written-legal-opinion/`, `strategic-litigation/`, `consultation-form/`, `request-a-meeting/`, `disclaimer/`, `articles/index.html`, `articles/hi/`, `site.css`, `sitemap.xml` and `robots.txt` are built. Do not edit them by hand and do not replace them with a one-page site.
- To change them, edit `tools/site.html` (English, with the Hindi in `data-hi`), or the titles and descriptions in `tools/build.py`, then run `python3 tools/build.py`.
- Articles are separate files: `articles/<name>/index.html` and `articles/<name>/hi/index.html`. For a new article, add both files and its card in `tools/site.html`, then run the build.
- `cheque-dates.js` is the cheque bounce date calculator (section 138). It is used on the home page (block in `tools/site.html`) and in `articles/cheque-bounce-section-138/`, in English and Hindi. The counting rules and the rulings behind them are noted at its top.
- The search on Home and Articles is built too. `search.js` in the main folder is made from `tools/search.js` (how it matches), `tools/search-words.txt` (English, Hindi, Roman Hindi and local spoken words, each line sent to its results) and the article cards and FAQ in `tools/site.html`. When an article or FAQ answer is added, add its words to `tools/search-words.txt` and run the build. Keep the `id` of each FAQ question.
- `default-bail.js` is the default bail date calculator (section 187(3) BNSS), used in `articles/bail-kinds-and-procedure/` in English and Hindi. The counting rules and rulings are noted at its top. Its answer for the U.P. Gangsters Act is to be checked again when the Hon'ble Courts settle the point.
