// Writes texts.js: every verse and hadith that names.js points to, in full.
//
//   node tools/make-texts.mjs
//
// The verses are the King Fahd Complex's own text for its Hafs font. quran.com's other text marks a sukoon
// with the sign that this font draws over letters that aren't said, so it can't be used with it.
import { writeFileSync } from 'node:fs';
import { namesData } from '../names.js';

const QURAN = 'https://api.quran.com/api/v4';
const HADITH = 'https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions';
const SAHEEH = 20;
const HAMIDULLAH = 31;

// The number is the one in the dataset, which counts Sahih Muslim differently from sunnah.com.
// No English where the dataset doesn't name the translator (Abu Dawud) or has a damaged text (al-Bukhari 844).
const HADITHS = {
    'Sunan Abi Dawud 3451': { book: 'abudawud', number: 3451 },
    'Sunan Abi Dawud 4955': { book: 'abudawud', number: 4955 },
    'Sahih al-Bukhari 844': { book: 'bukhari', number: 844 },
    'Sahih al-Bukhari 1120': { book: 'bukhari', number: 1120, by: 'Muhsin Khan' },
    'Sahih al-Bukhari 6099': { book: 'bukhari', number: 6099, by: 'Muhsin Khan' },
    'Sahih al-Bukhari 7392': { book: 'bukhari', number: 7392, by: 'Muhsin Khan' },
    'Sahih Muslim 179a': { book: 'muslim', number: 445, by: 'Abdul Hamid Siddiqui' },
    "Jami' at-Tirmidhi 2495": { book: 'tirmidhi', number: 2495, by: 'Abu Khaliyl (Darussalam)' }
};

async function get(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} ${url}`);
    return response.json();
}

const plain = html => html.replace(/<sup[^>]*>.*?<\/sup>/g, '').trim();
// a pause mark stands alone in one text and on the word before it in the other
const words = text => text.replace(/[\u06d6-\u06db\u06de\u06e9]/g, ' ').split(/\s+/).filter(Boolean);

// Only the letters, without harakat, marks and alifs. A ya at the end can be left out, as in al-Muta'âl.
const letters = word => word.normalize('NFD').replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640\u0627\u0671]/g, '').replace(/[\u0649\u064a]$/, '');

// Where a name stands in the words that are quoted for it. A word can have "and" or "by" in front of it, and
// can be without the article.
function itself(name, quoted) {
    const wanted = letters(name).replace(/^\u0644/, '');
    return quoted.findIndex(word => new RegExp(`^[\u0648\u0641\u0628\u0644]?\u0644?${wanted}$`).test(letters(word)));
}

const verses = {};
const surahs = {};
const { chapters } = await get(`${QURAN}/chapters`);
const texts = namesData.flatMap(({ number, arabic, where }) => [where, where.near].filter(place => place?.text).map(place => ({ number, arabic, ...place })));

for (const { number, arabic, kind, ref, text } of texts) {
    if (ref in HADITHS) continue;
    if (!verses[ref]) {
        const { verse } = await get(`${QURAN}/verses/by_key/${ref}?fields=text_qpc_hafs,text_uthmani&translations=${SAHEEH},${HAMIDULLAH}`);
        const translation = id => plain(verse.translations.find(({ resource_id }) => resource_id === id).text);
        verses[ref] = { ar: verse.text_qpc_hafs, en: translation(SAHEEH), fr: translation(HAMIDULLAH), about: {} };
        Object.defineProperty(verses[ref], 'uthmani', { value: words(verse.text_uthmani) });
        const chapter = chapters.find(({ id }) => id === Number(ref.split(':')[0]));
        surahs[chapter.id] = [chapter.name_simple, chapter.name_arabic];
    }
    // Which words of the verse names.js quotes, from the first one to the last one. When the verse has it as a name,
    // the name is enough.
    const all = verses[ref].uthmani;
    const quoted = words(text);
    const start = all.findIndex((_, i) => quoted.every((word, j) => all[i + j] === word));
    // the sign of a quarter counts as a word when the page splits the verse, and the number at the end isn't one
    const places = verses[ref].ar.split(/\s+/).flatMap((word, i) => (words(word).length && !/^[\u0660-\u0669]+$/.test(word) ? [i] : []));
    if (start < 0 || places.length !== all.length) throw new Error(`the words of name ${number} aren't in ${ref}`);
    const at = kind === 'quran' ? itself(arabic, quoted) : -1;
    verses[ref].about[number] = at < 0 ? [places[start], places[start + quoted.length - 1]] : [places[start + at], places[start + at]];
}

const hadiths = {};
const books = {};
for (const [ref, { book, number, by }] of Object.entries(HADITHS)) {
    const load = async lang => {
        books[lang + book] ??= await get(`${HADITH}/${lang}-${book}.min.json`);
        return books[lang + book].hadiths.find(({ hadithnumber }) => hadithnumber === number).text;
    };
    hadiths[ref] = { ar: await load('ara'), ...(by && { en: await load('eng'), by }) };
    for (const place of texts.filter(text => text.ref === ref)) {
        if (!hadiths[ref].ar.includes(place.text)) throw new Error(`the words of name ${place.number} aren't in ${ref}`);
    }
}

writeFileSync(new URL('../texts.js', import.meta.url), `// Every verse and hadith that names.js points to, in full. Written by tools/make-texts.mjs, so don't change it by hand.
// Verses: the King Fahd Complex's Hafs text, Saheeh International and Muhammad Hamidullah, from api.quran.com.
// \`about\` says where a name stands, counted in words from 0, or the words that its entry quotes.
// Hadith: github.com/fawazahmed0/hadith-api, version 1.
export const verses = ${JSON.stringify(verses, null, 4)};

export const surahs = ${JSON.stringify(surahs, null, 4)};

export const hadiths = ${JSON.stringify(hadiths, null, 4)};
`.replace(/\[\s+(\d+),\s+(\d+)\s+\]/g, '[$1, $2]').replace(/\[\s+("[^"]*"),\s+("[^"]*")\s+\]/g, '[$1, $2]'));
console.log(`${Object.keys(verses).length} verses, ${Object.keys(hadiths).length} hadith`);
