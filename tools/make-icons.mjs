// Draws the icons: a small sheet of the paper that name 1 has, with a plain panel and nothing on it.
// It needs a C compiler and ffmpeg.
import { fileURLToPath } from 'node:url';
import { papers, sheets } from '../papers.js';
import { cleanUp, draw, ffmpeg, file } from './draw.mjs';

const GOLD = '0xc79a3c';
const INK = '0x1b1a18';
const [sheet] = sheets;
const plain = papers[sheet.paper].replace('#', '0x');

// a few drops are enough at this size
draw(sheet, [{ name: 'icon', size: [9, 9, 1024] }], { width: 9, height: 9 });

// a rectangle in the middle, so many pixels of 1024 wide and high
const box = (width, height, colour) => `drawbox=x=${512 - width / 2}:y=${512 - height / 2}:w=${width}:h=${height}:color=${colour}:t=fill`;
const icon = (size, grow) => {
    const [width, height] = [560, 444];
    const frame = [[grow, INK], [grow * 0.76, GOLD], [grow * 0.24, INK], [0, plain]].map(([more, colour]) => box(width + 2 * more, height + 2 * more, colour));
    ffmpeg('-i', file('icon.ppm'), '-vf', [...frame, `scale=${size}:${size}:flags=area`].join(','), '-frames:v', '1', '-pred', 'mixed',
        fileURLToPath(new URL(`../icon-${size}.png`, import.meta.url)));
};
// at 32 pixels a frame has to be thicker to be there at all
icon(32, 44);
icon(180, 34);
icon(192, 34);
icon(512, 30);
cleanUp();
