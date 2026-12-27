// The tray on the About page. It makes a sheet of marbled paper with the steps of marbling.js, and takes its
// time for it. It's a worker that draws on the page's canvas, so scrolling stays smooth while it works.
import { DRIFT, LAND, OPEN, PULL, SPRAY, STROKE, marble, move } from './marbling.js';

const TALL = 9;             // the tray is this many centimetres high
const LONGEST = 0.16;       // and two points on an edge are never further apart than this
const BUDGET = 14;          // milliseconds of work in a frame. A slow phone takes longer for the whole sheet.
const MOST = 1 << 17;       // points

// Seconds for all the steps of one kind in a stage, and centimetres that the needle goes in a second.
const SECONDS = { [LAND]: 1.4, [OPEN]: 1.6, [SPRAY]: 0.4, [DRIFT]: 0.01, comb: 2, shawl: 5, nest: 8 };
const SPEED = { along: 42, across: 42, comb1: 9 };

let canvas;
let brush;
let scale;
let wide;                   // half the tray, in centimetres
const high = TALL / 2;

let sheet = null;
let next = 0;               // the first step that isn't done yet
let part = 0;               // how much of it is
let clock = 0;
let playing = false;
let last = 0;
let needle = null;

// the edges of all drops, one after the other
let xs = new Float64Array(MOST);
let ys = new Float64Array(MOST);
let spareX = new Float64Array(MOST);
let spareY = new Float64Array(MOST);
let points = 0;
let drops = [];
let moved = false;          // since the drops were measured

// The moment at which every step starts.
function plan({ steps, stages }) {
    const starts = new Float64Array(steps.length + 1);
    stages.forEach(({ what, from }, k) => {
        const to = stages[k + 1]?.from ?? steps.length;
        const count = {};
        for (let i = from; i < to; i++) count[steps[i][0]] = (count[steps[i][0]] ?? 0) + 1;
        for (let i = from; i < to; i++) {
            const [kind, cos, , offset] = steps[i];
            let seconds = SECONDS[kind === PULL || what === 'comb' ? what : kind] / count[kind];
            if (kind === STROKE && what !== 'comb') {
                // a stroke beside the tray has to be done, but there is nothing to see
                const seen = what === 'comb1' || Math.abs(offset) < (cos ? high : wide) + 0.4;
                seconds = seen ? 2 * (cos ? wide : high) / SPEED[what] : 0;
            }
            starts[i + 1] = starts[i] + seconds;
        }
    });
    return starts;
}

/* ---------- moving the ink ---------- */

function land([kind, x, y, area, colour, tone, squash, angle]) {
    const r = Math.sqrt(area);
    // a drop opens to ten times this size, but the spray doesn't
    const count = kind === SPRAY ? 10 : Math.max(12, Math.min(64, Math.ceil(20 * Math.PI * r / 0.12)));
    if (points + count > MOST) return;
    const from = points;
    for (let i = 0; i < count; i++) {
        const t = 2 * Math.PI * i / count;
        const at = r * (1 + squash * Math.cos(2 * (t - angle)));
        xs[points] = x + at * Math.cos(t);
        ys[points++] = y + at * Math.sin(t);
    }
    // a throw that opened wider is a little paler all over
    const full = Math.max(0.9, Math.min(1, 0.95 + 0.012 * tone));
    const mix = sheet.inks[colour].map((c, i) => Math.round(c * full + sheet.paper[i] * (1 - full)));
    drops.push({ from, to: points, colour: `rgb(${mix})`, left: 0, right: 0, top: 0, bottom: 0 });
}

function measure(drop) {
    let left = Infinity;
    let right = -Infinity;
    let top = Infinity;
    let bottom = -Infinity;
    for (let i = drop.from; i < drop.to; i++) {
        if (xs[i] < left) left = xs[i];
        if (xs[i] > right) right = xs[i];
        if (ys[i] < top) top = ys[i];
        if (ys[i] > bottom) bottom = ys[i];
    }
    drop.left = left;
    drop.right = right;
    drop.top = top;
    drop.bottom = bottom;
}

function measured() {
    if (moved) drops.forEach(measure);
    moved = false;
    return drops;
}

// One short pull of a needle, or of a comb with a needle every `pitch` centimetres. Ink that is far away stays.
function pull(x, y, cos, sin, length, reach, pitch = 0) {
    needle = { x, y, pitch };
    const far = 5 * reach;
    const teeth = pitch ? 1 : 0;
    for (const drop of measured()) {
        if (drop.right < x - far || drop.left > x + far) continue;
        if (!pitch && (drop.bottom < y - far || drop.top > y + far)) continue;
        for (let i = drop.from; i < drop.to; i++) {
            const dx = xs[i] - x;
            let dy = ys[i] - y;
            if (pitch) dy -= Math.round(dy / pitch) * pitch;
            if (Math.abs(dx) > far || Math.abs(dy) > far) continue;
            for (let j = -teeth; j <= teeth; j++) {
                const p = cos * dx + sin * (dy - j * pitch);
                const q = cos * (dy - j * pitch) - sin * dx;
                const r = Math.sqrt(p * p + q * q) + 1e-6;
                const strength = length * Math.exp(-r / reach);
                const along = strength * (1 - q * q / (r * reach));
                const across = strength * p * q / (r * reach);
                xs[i] += cos * along - sin * across;
                ys[i] += sin * along + cos * across;
            }
        }
        measure(drop);
    }
}

// A long stroke in short pulls, from one part of its way to another.
function stroke([, cos, sin, offset, force, reach, pitch, sway, waves], from, to) {
    const end = (cos ? wide : high) + 1;
    const way = Math.sign(force);
    const bit = 0.15 * reach;
    let count = 0;
    for (let at = from * 2 * end; at < to * 2 * end; at += bit) {
        const along = way * (at - end);
        const across = offset + sway * Math.sin(waves * along + offset);
        const turn = way * sway * waves * Math.cos(waves * along + offset);
        const x = cos * along - sin * across;
        const y = sin * along + cos * across;
        pull(x, y, way * cos - sin * turn, way * sin + cos * turn, bit, reach, pitch);
        if (++count % 12 === 0) refine();
    }
}

// Puts points between the ones that were pulled apart, on the curve that runs through their neighbours.
function refine() {
    const apart = (i, j) => (xs[i] - xs[j]) ** 2 + (ys[i] - ys[j]) ** 2 > LONGEST * LONGEST;
    let needed = false;
    for (const { from, to } of drops) {
        for (let i = from, j = to - 1; i < to && !needed; j = i++) needed = apart(i, j);
    }
    if (!needed) return;
    let n = 0;
    for (const drop of drops) {
        const { from } = drop;
        const count = drop.to - from;
        drop.from = n;
        for (let i = 0; i < count; i++) {
            const b = from + i;
            const c = from + (i + 1) % count;
            spareX[n] = xs[b];
            spareY[n++] = ys[b];
            // room for all the points that are still to come
            if (n + points - b >= MOST || !apart(b, c)) continue;
            const a = from + (i + count - 1) % count;
            const d = from + (i + 2) % count;
            spareX[n] = (9 * (xs[b] + xs[c]) - xs[a] - xs[d]) / 16;
            spareY[n++] = (9 * (ys[b] + ys[c]) - ys[a] - ys[d]) / 16;
        }
        drop.to = n;
    }
    [xs, spareX, ys, spareY, points] = [spareX, xs, spareY, ys, n];
}

// One step, or a part of a long one.
function take(step, from, to) {
    const { what } = sheet.stages[sheet.at];
    const [kind, ...values] = step;
    // the small unrest of the water would be a jump here
    if (kind === DRIFT) return;
    if (kind === PULL) {
        pull(...values);
        if (next % 12 === 0) refine();
    } else if (kind === STROKE && what !== 'comb' && sheet.starts[next + 1] > sheet.starts[next]) {
        // the comb's needles are a little thicker than in the big sheets, so that it can go slowly
        stroke(what === 'comb1' ? step.with(5, 0.32) : step, from, to);
    } else {
        move(step, xs, ys, points);
        moved = true;
        if (kind === LAND || kind === SPRAY) land(step);
        if (next % 40 === 0 || kind === STROKE) refine();
    }
}

// Does everything up to a moment.
function goTo(moment, budget = Infinity) {
    const { steps, stages, starts } = sheet;
    const began = performance.now();
    needle = null;
    while (next < steps.length && starts[next] < moment) {
        if (next === stages[sheet.at + 1]?.from) postMessage(stages[++sheet.at]);
        const all = starts[next + 1] - starts[next];
        const to = steps[next][0] === STROKE && all ? Math.min(1, (moment - starts[next]) / all) : 1;
        take(steps[next], part, to);
        part = to < 1 ? to : 0;
        if (part) break;
        next++;
        if (performance.now() - began > budget) break;
    }
    clock = next < steps.length && !part ? Math.min(moment, starts[next]) : moment;
    refine();
}

/* ---------- drawing ---------- */

function draw() {
    brush.setTransform(1, 0, 0, 1, 0, 0);
    brush.fillStyle = `rgb(${sheet.paper})`;
    brush.fillRect(0, 0, canvas.width, canvas.height);
    brush.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
    let colour = null;
    for (const drop of measured()) {
        if (drop.right < -wide || drop.left > wide || drop.bottom < -high || drop.top > high) continue;
        if (drop.colour !== colour) {
            if (colour) brush.fill();
            brush.beginPath();
            brush.fillStyle = colour = drop.colour;
        }
        brush.moveTo(xs[drop.from], ys[drop.from]);
        for (let i = drop.from + 1; i < drop.to; i++) brush.lineTo(xs[i], ys[i]);
        brush.closePath();
    }
    if (colour) brush.fill();
    if (!needle || !playing) return;
    brush.fillStyle = '#1b1a18';
    brush.beginPath();
    const { x, y, pitch } = needle;
    const first = pitch ? y - Math.ceil((y + high) / pitch) * pitch : y;
    for (let at = first; at <= high; at += pitch || Infinity) {
        brush.moveTo(x + 0.06, at);
        brush.arc(x, at, 0.06, 0, 2 * Math.PI);
    }
    brush.fill();
}

function frame(now) {
    if (!playing) return;
    goTo(clock + Math.min(Math.max(now - last, 0), 50) / 1000, BUDGET);
    last = now;
    if (next === sheet.steps.length) finish();
    else requestAnimationFrame(frame);
    draw();
}

function finish() {
    playing = false;
    postMessage({ what: 'done' });
}

/* ---------- what the page asks for ---------- */

function size({ width, height }) {
    canvas.width = width;
    canvas.height = height;
    scale = height / TALL;
    wide = width / scale / 2;
    if (sheet && !playing) draw();
}

const orders = {
    open(data) {
        canvas = data.canvas;
        brush = canvas.getContext('2d', { alpha: false });
        size(data);
    },
    size,
    // a new sheet, with some of its stages already done
    sheet({ pattern, seed, paper, inks, stages = 0 }) {
        sheet = { ...marble({ pattern, seed, width: 2 * wide, height: TALL }), paper, inks, at: -1 };
        sheet.starts = plan(sheet);
        [next, part, clock, points, drops] = [0, 0, 0, 0, []];
        if (stages) goTo(sheet.starts[sheet.stages[stages].from]);
        draw();
    },
    // a whole stage at once, for people who asked for less movement
    stage() {
        goTo(sheet.starts[sheet.stages[sheet.at + 2]?.from ?? sheet.steps.length]);
        if (next === sheet.steps.length) finish();
        draw();
    },
    play() {
        playing = true;
        last = performance.now();
        requestAnimationFrame(frame);
    },
    stop() {
        playing = false;
        draw();
    }
};

addEventListener('message', ({ data }) => orders[data.order](data));
