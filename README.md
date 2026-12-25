# Asmaa

A page for learning the 99 Names of Allah, with each name set as large as a line in a calligraphy copybook. You can browse them, study them one by one and quiz yourself on the meanings, in English, Arabic or French.

![The page on a desktop, with the name of the day in large Arabic over the search box and the first names](docs/screenshots/browse-light-1440-en.png)

Open it at https://asmaa-alpha.vercel.app

Search takes a transliteration, a meaning or a number, and Arabic with or without the vowel marks. In Study you mark the names you've learned, and Progress fills in a star for each one. All of that stays in your browser. Every name has its own address, so you can send somebody `#study/14`.

## Sources

The names and their order follow the list in Jami' at-Tirmidhi 3507 ([sunnah.com/tirmidhi:3507](https://sunnah.com/tirmidhi:3507)), with al-Ahad added at number 67. That list begins its count with the name Allah and does not include al-Ahad. sunnah.com shows its grading as Da'if (Darussalam).

The hadith that Allah has ninety-nine names, without a list, is in Sahih al-Bukhari 7392 ([sunnah.com/bukhari:7392](https://sunnah.com/bukhari:7392)) and Sahih Muslim 2677 ([sunnah.com/muslim:2677a](https://sunnah.com/muslim:2677a)).

Other lists of the names exist, for example the one in Sunan Ibn Majah 3861.

No single source is recorded for the meanings and reflections. Read them as explanation, not as quotation.

## Changing names.js

`names.js` holds the names, the meanings and the reflections. It only changes with a verified source, meaning the scholar, the work and the page, written in the pull request. This checks that the 99 names are there in order with every field filled in, and that nobody has changed the file by accident:

```bash
node check-names.mjs
```

```
99 names, all fields filled, file unchanged
```

After a change you meant to make, put the hash it prints into `check-names.mjs`. GitHub runs it on every push. It needs Node 22.7 or newer, and nothing else here does.

## Running it

There's nothing to install and no build step. A browser won't load modules from a `file://` address, so serve the folder:

```bash
git clone https://github.com/Abdalla-Eldoumani/asmaa.git
cd asmaa
python -m http.server 8000
```

Then open http://localhost:8000.

It's plain HTML, CSS and JavaScript. `script.js` keeps the state and draws the four views, `styles.css` holds the look in both themes and both directions, and `vercel.json` sets the security headers. What changed and when is in [CHANGELOG.md](CHANGELOG.md).

The fonts are [Newsreader](https://fonts.google.com/specimen/Newsreader) by Production Type and [Amiri](https://fonts.google.com/specimen/Amiri) by Khaled Hosny, from Google Fonts.

## License

[MIT](LICENSE). Written by Abdalla Eldoumani.

> "He is Allāh, the Creator, the Producer, the Fashioner; to Him belong the best names. Whatever is in the heavens and earth is exalting Him. And He is the Exalted in Might, the Wise." (Quran 59:24, Saheeh International)
