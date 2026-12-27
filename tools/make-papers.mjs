// Draws the pictures in papers/ from the list in papers.js. It needs a C compiler and ffmpeg.
//
//   node tools/make-papers.mjs          the pictures that aren't there yet
//   node tools/make-papers.mjs 14 20    the sheets of these names, again
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marble } from '../marbling.js';
import { papers, pigments, sheets } from '../papers.js';

const here = file => fileURLToPath(new URL(file, import.meta.url));
const out = here('../papers/');
mkdirSync(out, { recursive: true });
const temp = mkdtempSync(join(tmpdir(), 'papers-'));
const program = join(temp, 'marble');
execFileSync('cc', ['-O3', '-march=native', '-ffast-math', '-o', program, here('marble.c'), '-lm'], { stdio: 'inherit' });

// Width and height in centimetres, pixels across, and the quality (lower is better).
// `wall` hangs on the wall. `page` fills the page of a name, and `tall` is the middle of it for a phone.
const sizes = ({ double }) => ({
    wall: double ? [50.8, 30, 840, 34] : [24, 30, 400, 34],
    page: [51, 30, 1920, 42],
    tall: [24, 30, 900, 42]
});

const rgb = hex => hex.match(/\w\w/g).map(part => parseInt(part, 16));
const only = process.argv.slice(2).map(Number);

for (const sheet of sheets) {
    const pictures = Object.entries(sizes(sheet)).map(([name, size]) => ({ file: `${sheet.id}-${name}`, size }))
        .filter(({ file }) => (only.length ? sheet.numbers.some(n => only.includes(n)) : !existsSync(join(out, `${file}.avif`))));
    if (!pictures.length) continue;
    const { steps, dropped, w, h } = marble({ pattern: sheet.group.pattern, seed: sheet.id, sprinkle: sheet.sprinkle });
    const colours = [papers[sheet.paper], ...sheet.mix.map(name => pigments[name]), pigments.lead];
    const input = [
        [colours.length, ...colours.flatMap(rgb)], [w, h, dropped, steps.length],
        ...steps.map(([kind, ...values]) => [kind, values.length, ...values])
    ].map(line => line.join(' ')).join('\n');

    execFileSync(program, pictures.flatMap(({ file, size }) => [join(temp, `${file}.ppm`), ...size.slice(0, 3).map(String)]), { input });
    for (const { file, size } of pictures) {
        // the colours stay at full resolution: a red hairline on blue goes grey without that
        execFileSync('ffmpeg', [
            '-v', 'error', '-y', '-i', join(temp, `${file}.ppm`),
            '-vf', 'scale=out_color_matrix=bt709:out_range=full,format=yuv444p',
            '-c:v', 'libaom-av1', '-still-picture', '1', '-usage', 'allintra', '-crf', String(size[3]), '-cpu-used', '8', '-aom-params', 'tune=ssim',
            '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-color_range', 'pc',
            join(temp, `${file}.avif`)
        ]);
        copyFileSync(join(temp, `${file}.avif`), join(out, `${file}.avif`));
        rmSync(join(temp, `${file}.ppm`));
    }
    console.log(`${sheet.numbers.join(' and ')}: ${sheet.group.pattern}, ${sheet.mix.join(', ')} on ${sheet.paper}`);
}
rmSync(temp, { recursive: true });
