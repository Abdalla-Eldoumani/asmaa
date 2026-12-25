// Checks names.js: 99 names in order, every field there in three languages, and
// a file nobody has changed by accident. Run it with `node check-names.mjs`.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { namesData } from './names.js';

// After a change you mean to make, put the hash the script prints here.
const SHA256 = '95f8bfab0529951e5f5c3722184918ea1255f78efe0e9848206a72583c061da4';

const problems = [];
if (namesData.length !== 99) problems.push(`${namesData.length} names instead of 99`);
namesData.forEach((name, index) => {
    if (name.number !== index + 1) problems.push(`entry ${index + 1} is numbered ${name.number}`);
    const fields = [name.arabic, name.transliteration]
        .concat(['en', 'ar', 'fr'].flatMap(lang => [name.meaning?.[lang], name.reflection?.[lang]]));
    if (!fields.every(text => typeof text === 'string' && text.trim())) {
        problems.push(`name ${index + 1} has an empty field`);
    }
});

// Git on Windows can check the file out with CRLF line endings.
const text = readFileSync(new URL('names.js', import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const hash = createHash('sha256').update(text).digest('hex');
if (hash !== SHA256) problems.push(`names.js has changed, its hash is now ${hash}`);

for (const problem of problems) console.error(problem);
console.log(problems.length ? 'names.js needs a look' : '99 names, all fields filled, file unchanged');
process.exitCode = problems.length ? 1 : 0;
