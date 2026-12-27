// Checks names.js: 99 names in order, every field there in three languages, a source
// for every meaning and a place for every name, and a file nobody has changed by
// accident. Then it checks what is made from it: a sheet with its papers for every name,
// two names that are said together on one, and every verse and hadith in full.
// Run it with `node check-names.mjs`.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { books, namesData, whereLabels } from './names.js';
import { groupOf, sheetOf, sheets } from './papers.js';
import { hadiths, surahs, verses } from './texts.js';
import { ids } from './today.js';

// After a change you mean to make, put the hash the script prints here.
const SHA256 = 'cfb92df629a2915f6b251790c59fe502e1c6c8a5d78b69cca88e9d076904de1b';

const LANGUAGES = ['en', 'ar', 'fr'];
const problems = [];
const filled = text => typeof text === 'string' && text.trim() !== '';
const link = url => filled(url) && url.startsWith('https://');

function checkSources(where, sources) {
    if (!sources?.length) problems.push(`${where} has no source`);
    for (const { scholar, work, ref, url } of sources ?? []) {
        if (![scholar, work, ref].every(filled) || !link(url)) problems.push(`${where} has a source with an empty field`);
        const book = books.find(entry => entry.scholar === scholar && entry.work === work);
        if (url?.startsWith('https://shamela.ws/') && !url.startsWith(`${book?.url}/`)) {
            problems.push(`${where} links to a page outside ${scholar}, ${work}`);
        }
    }
}

// A hadith from another collection than al-Bukhari's or Muslim's has to say who graded it.
function checkText(where, { ref, text, url, grade } = {}) {
    if (![ref, text].every(filled) || !link(url)) problems.push(`${where} has no text or no address`);
    if (url?.startsWith('https://sunnah.com/') && !/^Sahih (al-Bukhari|Muslim) /.test(ref) && !filled(grade)) {
        problems.push(`${where} has a hadith without a grading`);
    }
}

if (namesData.length !== 99) problems.push(`${namesData.length} names instead of 99`);
namesData.forEach((name, index) => {
    const here = `name ${index + 1}`;
    if (name.number !== index + 1) problems.push(`entry ${index + 1} is numbered ${name.number}`);
    const fields = [name.arabic, name.arabicPronunciation, name.transliteration]
        .concat(LANGUAGES.flatMap(lang => [name.meaning?.[lang], name.reflection?.[lang]]));
    if (!fields.every(filled)) problems.push(`${here} has an empty field`);

    checkSources(here, name.sources);
    for (const { scholar } of books) {
        const named = name.reflection?.en.toLowerCase().includes(`${scholar.toLowerCase()} `);
        if (named && !name.sources?.some(source => source.scholar === scholar)) {
            problems.push(`${here} speaks of ${scholar} without a source for him`);
        }
    }

    const place = name.where;
    if (!place || !(place.kind in whereLabels)) {
        problems.push(`${here} does not say where it is found`);
    } else {
        checkSources(`${here}, where`, place.sources);
        if (place.kind !== 'list') checkText(`${here}, where`, place);
        if (place.near) checkText(`${here}, near`, place.near);
    }

    const pair = name.pairedWith;
    if (pair) {
        checkSources(`${here}, pair`, pair.sources);
        const partner = pair.number === null ? pair : namesData[pair.number - 1];
        if (!filled(partner?.arabic)) problems.push(`${here} is paired with nothing`);
        if (pair.number !== null && partner?.pairedWith?.number !== name.number) {
            problems.push(`${here} is paired with ${pair.number}, which is not paired back`);
        }
    }
});

// A pair is never shown without the other name, so it has to be on one sheet.
for (const { number, pairedWith } of namesData) {
    const here = `name ${number}`;
    if (sheets.filter(sheet => sheet.numbers.includes(number)).length !== 1) problems.push(`${here} is not on one sheet`);
    if (!groupOf(number)) problems.push(`${here} has no pattern`);
    const sheet = sheetOf(number);
    if (Boolean(pairedWith) !== Boolean(sheet?.double)) problems.push(`${here} is ${pairedWith ? '' : 'not '}said with another, and its sheet doesn't show that`);
    if (pairedWith?.number && !sheet?.numbers.includes(pairedWith.number)) problems.push(`${here} is not on the sheet of ${pairedWith.number}`);
}
if (sheets.map(({ id }) => id).join() !== ids.join()) problems.push('today.js has other sheets than papers.js');
for (const { id, wide } of sheets) {
    for (const size of ['wall', 'page', 'tall', ...(wide ? ['wide'] : [])]) {
        if (!existsSync(new URL(`papers/${id}-${size}.avif`, import.meta.url))) problems.push(`papers/${id}-${size}.avif is missing`);
    }
}

// Every text a name points to is there in full, with the words that are quoted.
for (const { number, where } of namesData) {
    for (const { ref, text } of [where, where?.near].filter(place => place?.text)) {
        const here = `name ${number}, ${ref}`;
        if (ref in hadiths) {
            if (!hadiths[ref].ar.includes(text)) problems.push(`${here} doesn't have the words that are quoted`);
            continue;
        }
        const verse = verses[ref];
        const [first, last] = verse?.about[number] ?? [];
        if (!verse || !['ar', 'en', 'fr'].every(lang => filled(verse[lang]))) problems.push(`${here} is missing or has an empty field`);
        else if (!(first <= last && last < verse.ar.split(/\s+/).length)) problems.push(`${here} doesn't say where the name stands`);
        if (!surahs[ref.split(':')[0]]?.every(filled)) problems.push(`${here} has no name for its surah`);
    }
}

// The page that says an address doesn't exist has a name on it too.
const lost = readFileSync(new URL('404.html', import.meta.url), 'utf8').match(/class="name" lang="ar">([^<]+)</)?.[1];
if (lost !== namesData[93].arabic) problems.push('404.html spells name 94 in another way');

// Two names with the same words for a meaning would teach that they mean the same.
for (const lang of LANGUAGES) {
    const seen = new Map();
    for (const { number, meaning } of namesData) {
        const words = meaning?.[lang]?.toLowerCase();
        if (seen.has(words)) problems.push(`names ${seen.get(words)} and ${number} share a meaning in ${lang}`);
        seen.set(words, number);
    }
}

// Git on Windows can check the file out with CRLF line endings.
const text = readFileSync(new URL('names.js', import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const hash = createHash('sha256').update(text).digest('hex');
if (hash !== SHA256) problems.push(`names.js has changed, its hash is now ${hash}`);

for (const problem of problems) console.error(problem);
console.log(problems.length ? 'something needs a look' : `99 names, every field, source and place filled, file unchanged
${sheets.length} sheets with their papers, every verse and hadith in full`);
process.exitCode = problems.length ? 1 : 0;
