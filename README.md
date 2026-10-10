# Asmaa

A web app for learning the 99 Beautiful Names of Allah (Asma ul-Husna). It sets each name as a large calligraphy plate on a ruled contents sheet, with a focused study mode that gives the name a plate of its own and a short reflection, a ten-question quiz, and a progress view that tracks the names you have learned, your favorites, a daily streak, and quiz accuracy.

The interface supports English, Arabic (with full RTL layout), and French. It works in light and dark themes.

## Live demo

[asmaa-alpha.vercel.app](https://asmaa-alpha.vercel.app/)

## Screenshots

Screenshots live in [`docs/screenshots/`](docs/screenshots/) and are captured at 375, 768, and 1440 widths in both themes.

## Features

- All 99 names in Arabic with diacritics, a transliteration, meanings in English, Arabic and French, and a short reflection in each language
- Browse view that lays the names out as plates on a ruled sheet, with search across name, transliteration, meaning and number that ignores harakat, accents and case
- A name of the day at the top of Browse, which you can hide until the next day
- Study view with the name set very large, the reflection, previous and next navigation, arrow keys, and a checkbox to mark a name as learned
- Quiz view with ten multiple-choice questions and immediate feedback; it keeps your place when you switch views or languages
- Progress view with four figures, a squared grid of 99 eight-point stars that fill as you mark names learned, and your favorites
- Light and dark themes in the style of a calligraphy copybook: near-black ink on white paper, or ivory on an ink ground, with emerald as the only accent
- Full RTL layout for Arabic
- Zero runtime dependencies, no build step

## Tech choices

The app is plain HTML, CSS, and modern JavaScript served as a static site. There is no framework, no bundler, no transpiler, and no `package.json`.

This is a deliberate choice. The data set is fixed at 99 entries, the app has four small views, and the interactive surface is small. Vanilla code is faster to load, easier to read in a single sitting, easier to fork, and easier to keep around without the maintenance overhead of a JavaScript build pipeline. New contributors can clone the repo, serve it with any static server, and edit the files directly.

## Quick start

Clone and open the page locally:

```bash
git clone https://github.com/Abdalla-Eldoumani/asmaa.git
cd asmaa
```

Modern browsers refuse to load ES modules from `file://`, so serve the directory:

```bash
python -m http.server 8000
# or
npx serve .
```

Then open `http://localhost:8000` in any modern browser. No install step, no compile step.

## Project structure

```
asmaa/
├── index.html              # Main page shell with all view containers
├── styles.css              # Design system tokens, layout, and components
├── script.js               # State, view rendering, persistence
├── names.js                # The 99 names, immutable religious content
├── 404.html                # Custom not-found page (Al-Hadi theme)
├── vercel.json             # Cache and security headers
├── docs/
│   ├── ARCHITECTURE.md     # How the pieces fit together
│   └── screenshots/        # README screenshots at 375/768/1440
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── CHANGELOG.md
└── LICENSE
```

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

The most important rule is documented there in full: `names.js` contains religious content and is reviewed by hand. Any change to that file must cite verified sources.

For broader context on architecture, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Security

To report a vulnerability, see [SECURITY.md](SECURITY.md).

## Sources

The names and their order follow the list in Jami' at-Tirmidhi 3507 ([sunnah.com/tirmidhi:3507](https://sunnah.com/tirmidhi:3507)), with al-Ahad added at number 67. That list begins its count with the name Allah and does not include al-Ahad. sunnah.com shows its grading as Da'if (Darussalam).

The hadith that Allah has ninety-nine names, without a list, is in Sahih al-Bukhari 7392 ([sunnah.com/bukhari:7392](https://sunnah.com/bukhari:7392)) and Sahih Muslim 2677 ([sunnah.com/muslim:2677a](https://sunnah.com/muslim:2677a)).

Other lists of the names exist, for example the one in Sunan Ibn Majah 3861.

No single source is recorded for the meanings and reflections. Read them as explanation, not as quotation.

## Attribution

The visual identity follows a calligraphy copybook: a white paper ground, near-black ink, deep emerald as the single accent, and each name set large on a ruled plate. The eight-point star (khatim Sulaymani) marks favorites and fills the progress grid.

Typography:

- [Newsreader](https://fonts.google.com/specimen/Newsreader) by Production Type
- [Amiri](https://fonts.google.com/specimen/Amiri) by Khaled Hosny

## License

[MIT](LICENSE).

## Author

Abdalla Eldoumani.

> "He is Allāh, the Creator, the Producer, the Fashioner; to Him belong the best names. Whatever is in the heavens and earth is exalting Him. And He is the Exalted in Might, the Wise." (Quran 59:24, Saheeh International)
