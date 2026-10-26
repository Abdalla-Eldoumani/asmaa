# Asmaa

A web app for learning the 99 Beautiful Names of Allah (Asma ul-Husna). Each name is set as a large calligraphy plate, with a study mode, a ten-question quiz, and a progress view. It is a static site in plain HTML, CSS and JavaScript, with the interface in English, Arabic (right to left) and French, in light and dark themes.

Live: [asmaa-alpha.vercel.app](https://asmaa-alpha.vercel.app/)

## Features

- All 99 names in Arabic with diacritics, a transliteration, meanings in English, Arabic and French, and a short reflection in each language
- Browse: the names laid out as plates on a ruled sheet, with search across name, transliteration, meaning and number that ignores harakat, accents and case, and a name of the day you can hide until tomorrow
- Study: one name at a time, set very large, with its reflection, previous and next buttons, arrow-key navigation, and a checkbox to mark it learned
- Quiz: ten multiple-choice questions with immediate feedback; it keeps your place when you switch views or languages
- Progress: names learned, favorites, a daily streak and quiz accuracy, plus a grid of 99 eight-point stars that fill as you learn names

Progress, favorites, language and theme are saved in the browser's `localStorage`; there is no backend.

Screenshots at 375, 768 and 1440 px widths, in both themes, are in [`docs/screenshots/`](docs/screenshots/).

## Run it locally

There is nothing to install and no build step. Browsers will not load ES modules from `file://`, so serve the folder with any static server:

```bash
git clone https://github.com/Abdalla-Eldoumani/asmaa.git
cd asmaa
python -m http.server 8000
```

Then open http://localhost:8000.

## How it is built

- `index.html`: the page shell and the containers for the four views
- `styles.css`: design tokens, layout, components, RTL rules and themes
- `script.js`: state, rendering, search, persistence and accessibility
- `names.js`: the 99 names, as a data module
- `404.html`: the not-found page
- `vercel.json`: security headers (CSP, HSTS and others) for the Vercel deployment

The app has no framework and no runtime dependencies; fonts come from Google Fonts. [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) explains the structure and the reasons for it.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. `names.js` holds religious content and is reviewed by hand: any change to it must cite verified sources. To report a vulnerability, see [SECURITY.md](SECURITY.md).

## Sources

The names and their order follow the list in Jami' at-Tirmidhi 3507 ([sunnah.com/tirmidhi:3507](https://sunnah.com/tirmidhi:3507)), with al-Ahad added at number 67. That list begins its count with the name Allah and does not include al-Ahad. sunnah.com shows its grading as Da'if (Darussalam).

The hadith that Allah has ninety-nine names, without a list, is in Sahih al-Bukhari 7392 ([sunnah.com/bukhari:7392](https://sunnah.com/bukhari:7392)) and Sahih Muslim 2677 ([sunnah.com/muslim:2677a](https://sunnah.com/muslim:2677a)).

Other lists of the names exist, for example the one in Sunan Ibn Majah 3861.

No single source is recorded for the meanings and reflections. Read them as explanation, not as quotation.

## Typography

- [Newsreader](https://fonts.google.com/specimen/Newsreader) by Production Type
- [Amiri](https://fonts.google.com/specimen/Amiri) by Khaled Hosny

## License

[MIT](LICENSE). Written by Abdalla Eldoumani.

> "He is Allāh, the Creator, the Producer, the Fashioner; to Him belong the best names. Whatever is in the heavens and earth is exalting Him. And He is the Exalted in Might, the Wise." (Quran 59:24, Saheeh International)
