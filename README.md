# Asmaa

A page for learning the 99 Names of Allah, with each name set as large as a line in a calligraphy copybook. You can browse them, study them one by one and quiz yourself on the meanings, in English, Arabic or French.

![The page on a desktop, with the name of the day in large Arabic over the search box and the first names](docs/screenshots/browse-light-1440-en.png)

Open it at https://asmaa-alpha.vercel.app

Search takes a transliteration, a meaning or a number, and Arabic with or without the vowel marks. In Study you mark the names you've learned, and Progress fills in a star for each one. All of that stays in your browser. Every name has its own address, so you can send somebody `#study/14`.

## Sources

**The list.** The names and their order follow the list in Jami' at-Tirmidhi 3507 ([sunnah.com/tirmidhi:3507](https://sunnah.com/tirmidhi:3507)), with al-Ahad added at number 67. That list begins its count with the name Allah and doesn't include al-Ahad. Az-Zajjaj and al-Khattabi, who each explained the names in a book, have it at the same place. Al-Albani, Ahmad Shakir and Zubair Ali Zai grade the hadith da'if. Ibn Hajar finds it stronger that the list isn't the words of the Prophet ﷺ (Fath al-Bari 11/217), and Ibn Uthaymin says no list of them is authentic from him (al-Qawa'id al-Muthla, p. 14).

The hadith that Allah has ninety-nine names, without a list, is in Sahih al-Bukhari 7392 ([sunnah.com/bukhari:7392](https://sunnah.com/bukhari:7392)) and Sahih Muslim 2677 ([sunnah.com/muslim:2677a](https://sunnah.com/muslim:2677a)). Other lists of the names exist, for example the one in Sunan Ibn Majah 3861, and Ibn Hajar shows that they differ a lot (Fath al-Bari 11/215-216).

**Where each name is found.** Because the list is weak, every name has a `where` that says how it's established:

| `kind` | Names | What it means |
|---|---|---|
| `quran` | 64 | In the Qur'an as a name, with the verse |
| `hadith` | 5 | In an authentic hadith as a name, with the hadith |
| `form` | 8 | In the Qur'an joined to another word or in another form, like the Light of the heavens and the earth (24:35) |
| `list` | 22 | In the list, but Ibn Hajar doesn't find it in the Qur'an as a name, and Ibn Uthaymin leaves it out of the names he gathered from the Qur'an and the Sunnah |

The first two follow Ibn Uthaymin, who gathered 81 names from the Qur'an and 18 from the Sunnah (al-Qawa'id al-Muthla, pp. 15-16). The rest follows Ibn Hajar (Fath al-Bari 11/218-219). Scholars differ over some of them, and then the entry says who holds what.

**Meanings and reflections.** Each one comes from a scholar who is named in the text, mostly al-Khattabi in Sha'n ad-Du'a', and after him as-Sa'di, al-Ghazali, az-Zajjaj, Ibn Kathir and Ibn al-Qayyim. The `sources` of a name give the book, the page and a link to that page on [Shamela](https://shamela.ws). The English and French are my wording of what the scholar says, so read them as a summary and not as a quotation. Arabic between «» is quoted from the page.

**Names said in pairs.** Some names are said of Allah together with another, like al-Qabid and al-Basit. Ibn al-Qayyim writes that to praise Him only for holding back, for retribution or for harm isn't allowed (Bada'i' al-Fawa'id 1/295). `pairedWith` gives the partner and the scholars who say so.

Long vowels carry a circumflex (â, î, û), and an apostrophe stands for both ʿayn and hamza. Search finds a name with or without them.

## Changing names.js

`names.js` holds the names, the meanings, the reflections and their sources. It only changes with a verified source, meaning the scholar, the work and the page, written in the pull request. This checks that the 99 names are there in order with every field filled in, that each has a source and a place where it's found, and that nobody has changed the file by accident:

```bash
node check-names.mjs
```

```
99 names, every field, source and place filled, file unchanged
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
