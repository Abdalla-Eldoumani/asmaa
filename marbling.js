// Works out how a sheet is marbled: where the drops of ink fall, how they open, and how the stylus
// and the comb go through them. The About page plays the result, and tools/marble.c draws it in full.
//
// Lengths are centimetres. The drop and the pull of the stylus are Aubrey Jaffer's
// (https://people.csail.mit.edu/jaffer/Marbling/Mathematics and https://arxiv.org/abs/1702.02106).
// A long stroke is that pull added up along a line, as a formula fitted to the sum.
// The order of the work and the patterns are the Turkish ones, from the textbook "Ebru I"
// of the Turkish Ministry of National Education.

// Every step moves all the ink that is already on the water.
export const LAND = 0;    // a drop falls:       x, y, r², ink, tone, squash, angle
export const OPEN = 1;    // more ink runs in:   x, y, r²
export const STROKE = 2;  // across the tray:    cos, sin, offset, pull, reach, pitch, sway, waves
export const PULL = 3;    // a bit of a curve:   x, y, cos, sin, length, reach
export const DRIFT = 4;   // the water moves:    kx, ky, phase, strength, and so on for each wave
export const SPRAY = 5;   // like LAND, but the drop is so small that it pushes nothing

const TURN = 2 * Math.PI;
const MOST = 1 << 16;           // drops on one sheet

// Every kind has a loop of its own, and all points are in the same kind of array, because this is what takes the time.
export function move([kind, a, b, c, d, e, f, g, h, ...more], xs, ys, count) {
    if (kind === LAND || kind === OPEN) open(a, b, c, xs, ys, count);
    else if (kind === STROKE) stroke(a, b, c, d, e, f, g, h, xs, ys, count);
    else if (kind === PULL) pull(a, b, c, d, e, f, xs, ys, count);
    else if (kind === DRIFT) drift([a, b, c, d, e, f, g, h, ...more], xs, ys, count);
}

function open(a, b, area, xs, ys, count) {
    for (let i = 0; i < count; i++) {
        const dx = xs[i] - a;
        const dy = ys[i] - b;
        const s = Math.sqrt(1 + area / (dx ** 2 + dy ** 2 + 1e-9));
        xs[i] = a + dx * s;
        ys[i] = b + dy * s;
    }
}

function stroke(cos, sin, offset, force, reach, pitch, sway, waves, xs, ys, count) {
    const thin = (pitch ? 0.02 : 0.04) / reach;
    const teeth = pitch ? 2 : 0;
    for (let i = 0; i < count; i++) {
        const along = cos * xs[i] + sin * ys[i];
        const across = cos * ys[i] - sin * xs[i] - offset - sway * Math.sin(waves * along + offset);
        // a comb is the same stroke again every `pitch` centimetres
        const nearest = pitch ? Math.round(across / pitch) * pitch : 0;
        let pulled = along;
        for (let j = -teeth; j <= teeth; j++) {
            const s = Math.sqrt(((across - nearest - j * pitch) / reach) ** 2 + thin * thin);
            pulled += force * Math.exp(-s) * (1.009 * Math.log(1 + 1 / s) + 0.608 - 0.181 * s - 0.802 * s * s);
        }
        const side = across + offset + sway * Math.sin(waves * pulled + offset);
        xs[i] = cos * pulled - sin * side;
        ys[i] = sin * pulled + cos * side;
    }
}

function pull(a, b, cos, sin, length, reach, xs, ys, count) {
    for (let i = 0; i < count; i++) {
        const x = xs[i];
        const y = ys[i];
        const p = cos * (x - a) + sin * (y - b);
        const q = cos * (y - b) - sin * (x - a);
        const r = Math.sqrt(p * p + q * q) + 1e-6;
        const strength = length * Math.exp(-r / reach);
        const along = strength * (1 - q * q / (r * reach));
        const across = strength * p * q / (r * reach);
        xs[i] = x + cos * along - sin * across;
        ys[i] = y + sin * along + cos * across;
    }
}

function drift(waves, xs, ys, count) {
    for (let i = 0; i < count; i++) {
        const x = xs[i];
        const y = ys[i];
        for (let j = 0; j < waves.length; j += 4) {
            const s = waves[j + 3] * Math.cos(waves[j] * x + waves[j + 1] * y + waves[j + 2]);
            xs[i] += s * waves[j + 1];
            ys[i] -= s * waves[j];
        }
    }
}

// The same seed always gives the same sheet.
function dice(seed) {
    const roll = () => {
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const between = (low, high) => low + (high - low) * roll();
    const bell = () => Math.sqrt(-2 * Math.log(1 - roll())) * Math.cos(TURN * roll());
    return { roll, between, bell };
}

// How each pattern's colours go on the water, first to last. `share` is the part of the sheet a colour
// takes, `r` the size of its drops, `apart` how far they keep from each other when they land. In battal
// the last colour covers most of the sheet. In the others every colour falls in smaller drops than the one before.
const COLOURS = {
    battal: [
        { share: 0.76, r: 0.38, spread: 0.45, drops: [2, 6], length: 1.6, spray: 1, apart: 1.4 },
        { share: 0.42, r: 0.24, spread: 0.55, drops: [3, 9], length: 1.8, spray: 2, apart: 1.8 },
        { share: 0.46, r: 0.30, spread: 0.60, drops: [3, 9], length: 1.7, spray: 3, apart: 1.8 },
        { share: 0.62, r: 0.62, spread: 0.55, drops: [3, 10], length: 1.7, spray: 10, apart: 2.9 }
    ],
    bulbul: [
        { share: 0.84, r: 0.60, spread: 0.40, drops: [2, 5], length: 1.6, spray: 0, apart: 1.4 },
        { share: 0.27, r: 0.22, spread: 0.50, drops: [3, 9], length: 2.2, spray: 3, apart: 1.8 },
        { share: 0.24, r: 0.195, spread: 0.50, drops: [3, 9], length: 2.2, spray: 3, apart: 1.8 },
        { share: 0.21, r: 0.17, spread: 0.50, drops: [3, 9], length: 2.2, spray: 3, apart: 1.8 }
    ],
    raked: [
        { share: 0.80, r: 0.62, spread: 0.40, drops: [2, 5], length: 1.6, spray: 0, apart: 1.4 },
        { share: 0.40, r: 0.42, spread: 0.50, drops: [3, 8], length: 1.7, spray: 1, apart: 1.8 },
        { share: 0.34, r: 0.35, spread: 0.50, drops: [3, 8], length: 1.7, spray: 1, apart: 1.8 },
        { share: 0.28, r: 0.28, spread: 0.50, drops: [3, 8], length: 1.7, spray: 1, apart: 1.8 }
    ]
};

// `margin` is how far the ink goes beyond the paper, because the strokes bring it in from there.
export function marble({ pattern, seed, sprinkle = 0, width = 51, height = 30, margin = { battal: 2, bulbul: 3 }[pattern] ?? 4.5 }) {
    const { roll, between, bell } = dice(seed * 7919);
    const w = width / 2 + margin;
    const h = height / 2 + margin;

    const steps = [];
    // what is being done, and from which step on
    const stages = [];
    const begin = (what, ink) => stages.push({ what, ink, from: steps.length });
    // where the ink of each drop runs in: that place gets pushed around like everything else
    const xs = new Float64Array(MOST);
    const ys = new Float64Array(MOST);
    const radius = new Float64Array(MOST);
    let count = 0;

    const go = step => {
        move(step, xs, ys, count);
        steps.push(step);
    };
    const land = (ink, x, y, r, tone, kind = LAND) => {
        go([kind, x, y, r * r, ink, tone, 0.1 * bell(), TURN * roll()]);
        xs[count] = x;
        ys[count] = y;
        radius[count++] = r;
    };
    const drift = (size, strength) => {
        const step = [DRIFT];
        for (let i = 0; i < 14; i++) {
            const angle = TURN * roll();
            const k = TURN / (size * Math.exp(0.45 * bell()));
            step.push(k * Math.cos(angle), k * Math.sin(angle), TURN * roll(), strength * Math.sqrt(2 / 14) / k);
        }
        go(step);
    };

    // One colour. A throw of the brush leaves a cluster of drops. They all open at the same time and press
    // on each other, so a vein of what was there before stays between them. The later colours will push this
    // one outwards, so it only falls on the `inner` part of the tray.
    function colour(ink, { share, r: size, spread, drops, length, spray, apart }, inner) {
        const first = count;
        const more = [];
        const throws = [];
        const rounds = size > 0.5 ? 6 : 4;
        // a rectangle of ink opens into a rounded one, so it starts a little too large
        const wide = w * inner * 1.12;
        const tall = h * inner * 1.18;
        let left = share / (1 - share) * 4 * wide * tall / Math.PI;

        while (left > 0) {
            // the emptiest of eight places
            let best = -1;
            let cx;
            let cy;
            for (let i = 0; i < 8; i++) {
                const x = wide * between(-1, 1);
                const y = tall * between(-1, 1);
                const room = throws.reduce((least, [tx, ty]) => Math.min(least, Math.hypot(x - tx, y - ty)), Infinity);
                if (room > best) [best, cx, cy] = [room, x, y];
            }
            throws.push([cx, cy]);

            const many = drops[0] + Math.floor((drops[1] - drops[0] + 1) * roll());
            const turn = TURN * roll();
            const bend = between(-0.6, 0.6);
            const big = Math.exp(0.3 * bell());
            const tone = bell();
            for (let i = 0; i < many; i++) {
                const u = (i + 0.5) / many * 2 - 1;
                const r = size * big * Math.exp(spread * bell() - spread * spread / 2);
                const start = 0.1 * r;
                for (let tries = 0; tries < 25; tries++) {
                    const loose = 1 + 0.06 * tries;
                    const p = (u + 0.5 * loose * bell() / many) * length * size * many * 0.5;
                    const q = (bend * u * u * many * 0.5 + 0.45 * loose * bell()) * size;
                    const x = cx + inner * (Math.cos(turn) * p - Math.sin(turn) * q);
                    const y = cy + inner * (Math.sin(turn) * p + Math.cos(turn) * q);
                    let free = true;
                    for (let j = first; j < count && free; j++) {
                        free = (x - xs[j]) ** 2 + (y - ys[j]) ** 2 > (apart * (start + radius[j])) ** 2;
                    }
                    if (!free) continue;
                    land(ink, x, y, start, tone);
                    more.push(r * r - start * start);
                    left -= r * r;
                    break;
                }
            }
        }
        for (let round = 0; round < rounds; round++) {
            more.forEach((all, i) => go([OPEN, xs[first + i], ys[first + i], all / rounds]));
        }
        // the fine spray that comes with a throw
        throws.forEach(() => {
            const tone = bell();
            for (let i = Math.floor(spray + roll()); i > 0; i--) {
                land(ink, w * between(-1, 1), h * between(-1, 1), 0.045 * Math.exp(0.55 * bell()), tone, SPRAY);
            }
        });
    }

    // Back and forth over the whole tray, every stroke against the last one.
    function backAndForth(cos, sin, pitch, pull, reach) {
        const half = Math.hypot(w, h);
        let way = roll() < 0.5 ? 1 : -1;
        for (let at = -half + pitch * roll(); at < half; at += pitch * (1 + 0.1 * bell())) {
            go([STROKE, cos, sin, at, way * pull * (1 + 0.08 * bell()), reach, 0, between(0.02, 0.07) * pitch, between(0.12, 0.3)]);
            way = -way;
        }
    }
    function pullAlong(points, reach) {
        for (let i = 1; i < points.length; i++) {
            const [x0, y0] = points[i - 1];
            const [x1, y1] = points[i];
            const length = Math.hypot(x1 - x0, y1 - y0);
            go([PULL, (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / length, (y1 - y0) / length, length, reach]);
        }
    }
    // Rows of lying S shapes, every row against the last one.
    function shawl(pitch, swing, wave, reach) {
        let way = roll() < 0.5 ? 1 : -1;
        for (let row = -h + pitch * roll(); row < h; row += pitch * (1 + 0.06 * bell())) {
            const phase = TURN * roll();
            const size = swing * (1 + 0.1 * bell());
            const k = TURN / (wave * (1 + 0.08 * bell()));
            const lean = between(0.5, 0.9);
            const points = [];
            for (let t = -w - 2; t < w + 2; t += 0.14 * reach / Math.hypot(1, size * k * Math.cos(k * t + phase))) {
                const u = k * t + phase;
                points.push([t + lean * size * Math.sin(2 * u) * 0.5, row + size * Math.sin(u)]);
            }
            pullAlong(way > 0 ? points : points.reverse(), reach);
            way = -way;
        }
    }
    // A spiral from the outside in.
    function nest(cx, cy, size, turns, way, reach) {
        const from = TURN * roll();
        const end = TURN * turns;
        const points = [];
        for (let t = 0; t < end;) {
            const r = size * (1 - t / end) ** 0.85 + 0.02;
            points.push([cx + r * Math.cos(from + way * t), cy + r * Math.sin(from + way * t)]);
            t += 0.14 * reach / Math.max(r, 0.15);
        }
        pullAlong(points, reach);
    }
    function nests(pitch, reach) {
        const way = roll() < 0.5 ? 1 : -1;
        const places = [];
        const left = pitch * roll();
        const top = pitch * roll();
        for (let row = 0; -h + top + row * pitch < h + pitch; row++) {
            for (let x = -w + left + (row % 2) * pitch / 2; x < w + pitch; x += pitch) {
                places.push([x, -h + top + row * pitch]);
            }
        }
        for (const [x, y] of places) {
            nest(x + 0.05 * pitch * bell(), y + 0.05 * pitch * bell(), pitch * between(0.4, 0.45), between(1.5, 1.9), way, reach);
        }
        // small ones between them, the other way round
        for (const [x, y] of places) {
            nest(x + pitch * (0.5 + 0.04 * bell()), y + pitch * 0.36, pitch * between(0.15, 0.2), 1.3, -way, reach * 0.7);
        }
    }

    const colours = COLOURS[pattern] ?? COLOURS.raked;
    colours.forEach((plan, i) => {
        const inner = colours.slice(i).reduce((part, { share }) => part * Math.sqrt(1 - share), 1);
        begin('ink', i);
        colour(i, plan, inner);
        if (pattern === 'battal' && i === 0) {
            // Düzgünman's way: comb the first colour, so that the bare places become thin veins
            begin('comb');
            backAndForth(1, 0, 0.5, 0.25, 0.2);
            backAndForth(0, 1, 0.5, 0.25, 0.2);
        }
        drift(3, 0.05);
    });

    const dropped = steps.length;
    if (pattern === 'bulbul') {
        begin('nest');
        nests(6, 0.62);
    }
    if (!COLOURS[pattern]) {
        begin('along');
        backAndForth(1, 0, 2.7, 1.1, 0.95);
        begin('across');
        backAndForth(0, 1, 2.7, 1.1, 0.95);
    }
    if (pattern === 'sal') {
        begin('shawl');
        shawl(6.2, 1.9, 12, 0.7);
    }
    if (pattern === 'tarakli') {
        begin('comb1');
        go([STROKE, 1, 0, 0.85 * roll(), 0.42, 0.24, 0.85, 0.136, 0.35]);
    }

    for (let i = Math.round(sprinkle * 4 * w * h / 14); i > 0; i--) {
        const x = w * between(-1, 1);
        const y = h * between(-1, 1);
        const wide = between(1.2, 3.2);
        const tone = bell();
        for (let j = 0; j < 14; j++) {
            land(colours.length, x + wide * bell(), y + wide * bell(), 0.055 * Math.exp(0.62 * bell()), tone);
        }
    }
    drift(1.3, 0.035);
    drift(0.45, 0.01);
    return { steps, stages, dropped, w, h };
}
