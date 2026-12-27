// Draws the pictures in papers/ from the list in papers.js. It needs a C compiler and ffmpeg.
//
//   node tools/make-papers.mjs          the pictures that aren't there yet
//   node tools/make-papers.mjs 14 20    the sheets of these names, again
import { copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sheets } from '../papers.js';
import { cleanUp, draw, ffmpeg, file } from './draw.mjs';

const out = fileURLToPath(new URL('../papers/', import.meta.url));
mkdirSync(out, { recursive: true });

// Width and height in centimetres, pixels across, and the quality (lower is better).
// `wall` hangs on the wall. `page` fills the page of a name, and `tall` is the middle of it for a phone.
const sizes = ({ double }) => ({
    wall: double ? [50.8, 30, 840, 34] : [24, 30, 400, 34],
    page: [51, 30, 1920, 42],
    tall: [24, 30, 900, 42]
});

const only = process.argv.slice(2).map(Number);

for (const sheet of sheets) {
    const pictures = Object.entries(sizes(sheet)).map(([kind, [...size]]) => ({ quality: size.pop(), size, name: `${sheet.id}-${kind}` }))
        .filter(({ name }) => (only.length ? sheet.numbers.some(n => only.includes(n)) : !existsSync(join(out, `${name}.avif`))));
    if (!pictures.length) continue;
    draw(sheet, pictures);
    for (const { name, quality } of pictures) {
        // the colours stay at full resolution: a red hairline on blue goes grey without that
        ffmpeg(
            '-i', file(`${name}.ppm`), '-vf', 'scale=out_color_matrix=bt709:out_range=full,format=yuv444p',
            '-c:v', 'libaom-av1', '-still-picture', '1', '-usage', 'allintra', '-crf', String(quality), '-cpu-used', '8', '-aom-params', 'tune=ssim',
            '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-color_range', 'pc',
            file(`${name}.avif`)
        );
        copyFileSync(file(`${name}.avif`), join(out, `${name}.avif`));
        rmSync(file(`${name}.ppm`));
    }
    console.log(`${sheet.numbers.join(' and ')}: ${sheet.group.pattern}, ${sheet.mix.join(', ')} on ${sheet.paper}`);
}
cleanUp();
