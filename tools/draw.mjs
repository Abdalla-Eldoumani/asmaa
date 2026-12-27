// Draws sheets with marble.c. It needs a C compiler, and ffmpeg for the finished pictures.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marble } from '../marbling.js';
import { papers, pigments } from '../papers.js';

const temp = mkdtempSync(join(tmpdir(), 'papers-'));
const program = join(temp, 'marble');
execFileSync('cc', ['-O3', '-march=native', '-ffast-math', '-o', program, fileURLToPath(new URL('marble.c', import.meta.url)), '-lm'], { stdio: 'inherit' });

export const file = name => join(temp, name);
export const ffmpeg = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args]);
export const cleanUp = () => rmSync(temp, { recursive: true });

// `pictures` has a name, a width and a height in centimetres and the pixels across for each one. They come out as .ppm.
export function draw(sheet, pictures, tray = {}) {
    const { steps, dropped, w, h } = marble({ pattern: sheet.group.pattern, seed: sheet.id, sprinkle: sheet.sprinkle, ...tray });
    const colours = [papers[sheet.paper], ...sheet.mix.map(name => pigments[name]), pigments.lead];
    const input = [
        [colours.length, ...colours.flatMap(hex => hex.match(/\w\w/g).map(part => parseInt(part, 16)))],
        [w, h, dropped, steps.length],
        ...steps.map(([kind, ...values]) => [kind, values.length, ...values])
    ].map(line => line.join(' ')).join('\n');
    execFileSync(program, pictures.flatMap(({ name, size }) => [file(`${name}.ppm`), ...size.map(String)]), { input });
}
