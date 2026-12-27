# Asmaa

A site for learning the 99 names of Allah. Every name is written on its own sheet of marbled paper, and its page says what the scholars say it means and where it's found. It's in English, Arabic and French, it works offline, and it has no accounts.

![The names on a white wall, each one on its own sheet of marbled paper, with today's name large at the top](docs/screenshots/names-1440.jpg)

Open it at https://asmaa-alpha.vercel.app

- **Names.** The sheets hang in the order of the list. Search takes a transliteration, a meaning or a number, and Arabic with or without the vowel marks.
- **Study.** Press a sheet to read about the name, with the book and the page behind every meaning and the verse or the hadith in full. The arrow keys and a swipe go to the next one.
- **Pairs.** Some names are said together, like al-Qâbid and al-Bâsit. They share a double sheet and are never shown alone, not even in the quiz.
- **Quiz.** Ten sheets with four meanings each. The keys 1 to 4 answer from the keyboard.
- **Progress.** A name you know gets a gold frame, and its paper shows its colours on the progress page. This stays in your browser and nowhere else.

Every name has its own address, so you can send somebody `#study/14`.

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

The first two follow Ibn Uthaymin, who gathered 81 names from the Qur'an and 18 from the Sunnah (al-Qawa'id al-Muthla, pp. 15-16). The other two follow Ibn Hajar (Fath al-Bari 11/218-219). Only Mâlikul-Mulk and Dhul-Jalâli wal-Ikrâm follow Ibn Uthaymin there too, who gives them as names that come joined to another word (p. 16). The `sources` of a `where` say who counts the name that way.

**Meanings and reflections.** Each one comes from a scholar who is named in the text, mostly al-Khattabi in Sha'n ad-Du'a', and after him as-Sa'di, al-Ghazali, az-Zajjaj, Ibn Kathir and Ibn al-Qayyim. The `sources` of a name give the book, the page and a link to that page on [Shamela](https://shamela.ws). The English and French are my wording of what the scholar says, so read them as a summary and not as a quotation. Arabic between «» is quoted from the page.

**Names said in pairs.** Some names are said of Allah together with another, like al-Qabid and al-Basit. Ibn al-Qayyim writes that to praise Him only for holding back, for retribution or for harm isn't allowed (Bada'i' al-Fawa'id 1/295). `pairedWith` gives the partner and the scholars who say so, and the two are written on one sheet.

**Verses and hadith in full.** `texts.js` has every verse and hadith that `names.js` points to. The verses are the King Fahd Complex's Hafs text with the translations of Saheeh International and Muhammad Hamidullah, from [quran.com's API](https://api-docs.quran.foundation). The hadith are from [hadith-api](https://github.com/fawazahmed0/hadith-api). Three of them have no English here: that source doesn't name the translator of Sunan Abi Dawud, and its text of al-Bukhari 844 is damaged. The French pages show the hadith in Arabic only, because I found no French translation with a named translator.

Long vowels carry a circumflex (â, î, û), and an apostrophe stands for both ʿayn and hamza. Search finds a name with or without them.

## The papers

Calligraphers mount a line of writing on plain paper and put marbled paper around it. In Turkish that paper is called ebru. Ink is dropped on thickened water, a needle or a comb goes through it, and a sheet of paper takes it off.

The papers here are worked out with the same steps. `marbling.js` decides where every drop falls and how the needle pulls it, with [Aubrey Jaffer's mathematics](https://people.csail.mit.edu/jaffer/Marbling/Mathematics), and the number of the name is the seed. So a name always has the same paper. `tools/marble.c` follows the edge of every drop and draws the sheet. On the About page you can watch one being made.

There are five patterns, because al-Halimi sorts the names under five beliefs and al-Bayhaqi has chapters for each of them (al-Asma' was-Sifat 1/35). `papers.js` has the groups with the page of every name. Al-Mâjid isn't in those chapters, so it follows al-Majîd, which has the same root. Al-Bâtin is in another chapter than az-Zâhir, but the two share a sheet, and it has the pattern of the first one.

This draws the paper of name 14 again:

```bash
node tools/make-papers.mjs 14
```

Without a number it draws the pictures that are missing. It needs a C compiler and an ffmpeg with libaom, and one sheet took between 15 seconds and 2 minutes here. `node tools/make-icons.mjs` draws the icons from the paper of name 1.

Browsers keep the papers for when there is no connection. If you change one, raise the number of `asmaa-1` in `sw.js`, or visitors keep the old one.

## Changing names.js

`names.js` holds the names, the meanings, the reflections and their sources. It only changes with a verified source, meaning the scholar, the work and the page, written in the pull request. This checks that the 99 names are there in order with every field filled in, that each has a source, a place where it's found and a sheet, that pairs are on one sheet, and that nobody has changed the file by accident:

```bash
node check-names.mjs
```

```
99 names, every field, source and place filled, file unchanged
89 sheets with their papers, every verse and hadith in full
```

After a change you meant to make, put the hash it prints into `check-names.mjs`. GitHub runs it on every push. It needs Node 22.7 or newer. So do the scripts in `tools/`, and nothing else here does.

If a name got another verse or hadith, fetch it in full:

```bash
node tools/make-texts.mjs
```

## Running it

There's nothing to install and no build step. A browser won't load modules from a `file://` address, so serve the folder:

```bash
git clone https://github.com/Abdalla-Eldoumani/asmaa.git
cd asmaa
python -m http.server 8000
```

Then open http://localhost:8000.

It's plain HTML, CSS and JavaScript:

- `script.js` keeps the state and draws the pages, and `styles.css` has the look in both themes and both directions
- `words.js` has everything the site says itself, in the three languages
- `papers.js` says which sheet a name has
- `first.js` sets the saved colours and the direction before the page is drawn
- `today.js` picks today's sheet and asks for its picture early
- `making.js` and `tray.js` are the tray on the About page
- `sw.js` keeps the site for when there is no connection
- `vercel.json` sets the security headers

What changed and when is in [CHANGELOG.md](CHANGELOG.md).

The names and the verses are set in the Hafs font of the King Fahd Complex for the Printing of the Holy Quran. The other Arabic is in [Scheherazade New](https://software.sil.org/scheherazade/) and the Latin text in [Gentium Book Plus](https://software.sil.org/gentium/), both by SIL. Those two are cut down to the letters the site needs, and have another name inside because their licence asks for that. The licences are in `fonts/`.

## License

[MIT](LICENSE). Written by Abdalla Eldoumani.

> "He is Allāh, the Creator, the Producer, the Fashioner; to Him belong the best names. Whatever is in the heavens and earth is exalting Him. And He is the Exalted in Might, the Wise." (Quran 59:24, Saheeh International)
