# Screenshots

This directory holds screenshots of the app for the project [README](../../README.md), captured at three viewport sizes:

- `375x812`: small phone
- `768x1024`: tablet
- `1440x900`: desktop

Browse is captured in light and dark in English, and in light in Arabic. Study, Quiz and Progress are captured in light and dark in English. Each image shows the first screen of the view, with fifteen names marked learned, three favorites, and the first quiz question answered.

Filenames follow the pattern `{view}-{theme}-{width}-{lang}.png`, for example `browse-dark-1440-en.png` or `browse-light-375-ar.png`.

## Regenerating

Serve the app locally (`python -m http.server 8000`), open each view at the sizes above, and save the first screen over the file with the same name. A browser automation tool such as Playwright can do this in one pass.
