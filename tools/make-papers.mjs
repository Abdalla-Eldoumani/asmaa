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

// Width and height in centimetres, pixels across, then the quality and the effort (lower is better for both).
// With less effort the encoder leaves ripples in the drops.
// `wall` hangs on the wall, and `wide` is there for a sheet that has a whole row on a phone.
// `page` fills the page of a name, and `tall` is the middle of it for a phone.
const sizes = ({ double, wide, group }) => {
    // the combed patterns are so dense that a loss doesn't show, and they take the encoder three times as long
    const drops = group.pattern === 'battal';
    const small = drops ? [38, 4] : [42, 5];
    const large = drops ? [41, 5] : [45, 6];
    return {
        wall: double ? [50.8, 30, 840, ...small] : [24, 30, 400, ...small],
        page: [51, 30, 1920, ...large],
        tall: [24, 30, 900, ...large],
        ...(wide && { wide: [50.8, 30, 840, ...small] })
    };
};

const only = process.argv.slice(2).map(Number);

for (const sheet of sheets) {
    const pictures = Object.entries(sizes(sheet)).map(([kind, [across, down, pixels, quality, effort]]) => ({ name: `${sheet.id}-${kind}`, size: [across, down, pixels], quality, effort }))
        .filter(({ name }) => (only.length ? sheet.numbers.some(n => only.includes(n)) : !existsSync(join(out, `${name}.avif`))));
    if (!pictures.length) continue;
    draw(sheet, pictures);
    for (const { name, quality, effort } of pictures) {
        // the colours stay at full resolution: a red hairline on blue goes grey without that
        ffmpeg(
            '-i', file(`${name}.ppm`), '-vf', 'scale=out_color_matrix=bt709:out_range=full,format=yuv444p',
            '-c:v', 'libaom-av1', '-still-picture', '1', '-usage', 'allintra', '-crf', String(quality), '-cpu-used', String(effort), '-aom-params', 'tune=ssim',
            '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-color_range', 'pc',
            file(`${name}.avif`)
        );
        copyFileSync(file(`${name}.avif`), join(out, `${name}.avif`));
        rmSync(file(`${name}.ppm`));
    }
    console.log(`${sheet.numbers.join(' and ')}: ${sheet.group.pattern}, ${sheet.mix.join(', ')} on ${sheet.paper}`);
}
cleanUp();
