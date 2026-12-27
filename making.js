// The part of the About page where a sheet is made in front of you. tray.js does the work.
import { el, plain } from './dom.js';
import { groups, papers, pigments } from './papers.js';

const pick = list => list[Math.floor(Math.random() * list.length)];
const rgb = hex => hex.match(/\w\w/g).map(part => parseInt(part, 16));

// Gives the part of the page and a way to end it. A browser that can't draw in a worker doesn't get it.
export function making(words) {
    if (!('OffscreenCanvas' in window) || !HTMLCanvasElement.prototype.transferControlToOffscreen) return { node: null, end() {} };
    const text = words.aboutText;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const tray = new Worker('tray.js', { type: 'module' });
    const canvas = el('canvas', { role: 'img', 'aria-label': text.watch });
    const says = el('p', { role: 'status' }, text.steps.ready);
    let state = 'ready';
    let mix;

    const fresh = (pattern, stages) => {
        mix = pick(groups.find(group => group.pattern === pattern).mixes);
        tray.postMessage({
            order: 'sheet', pattern, stages, seed: 100 + Math.floor(Math.random() * 1e6),
            paper: rgb(pick(Object.values(papers))), inks: mix.map(ink => rgb(pigments[ink]))
        });
    };
    const patterns = [...groups].reverse().map(({ pattern }) => {
        const input = el('input', { type: 'radio', name: 'pattern', value: pattern, checked: pattern === 'gelgit', change: () => start() });
        return el('label', { class: 'box' }, input, el('span', {}, words.patterns[pattern]));
    });
    const button = el('button', { class: 'button', type: 'button', click: () => (state === 'playing' ? stop() : state === 'stopped' ? goOn() : start()) });
    const show = now => {
        state = now;
        button.textContent = { ready: text.play, playing: text.stop, stopped: text.goOn, done: text.play }[now];
    };

    const start = () => {
        fresh(patterns.map(label => label.firstChild).find(input => input.checked).value, 0);
        goOn();
    };
    const goOn = () => {
        show(calm.matches ? 'stopped' : 'playing');
        tray.postMessage({ order: calm.matches ? 'stage' : 'play' });
    };
    const stop = () => {
        show('stopped');
        tray.postMessage({ order: 'stop' });
    };

    tray.addEventListener('message', ({ data: { what, ink } }) => {
        if (state === 'ready') return;
        if (what === 'done') show('done');
        const inkName = words.inks[mix[ink]];
        const said = plain(text.steps[what], inkName);
        says.textContent = said.charAt(0).toUpperCase() + said.slice(1);
    });

    const size = () => {
        const sharp = Math.min(devicePixelRatio, 2);
        return { width: Math.round(canvas.clientWidth * sharp), height: Math.round(canvas.clientHeight * sharp) };
    };
    // the first size comes when the page is laid out
    let open = false;
    const watch = new ResizeObserver(() => {
        if (!canvas.clientWidth) return;
        if (open) return tray.postMessage({ order: 'size', ...size() });
        open = true;
        const handed = canvas.transferControlToOffscreen();
        tray.postMessage({ order: 'open', canvas: handed, ...size() }, [handed]);
        // three colours are on the water already, so that there is something to see
        fresh('gelgit', 3);
    });
    watch.observe(canvas);

    show('ready');
    return {
        node: el('div', { class: 'making' },
            el('div', { class: 'tray' }, canvas),
            says,
            el('div', { class: 'choose' }, button, el('fieldset', {}, el('legend', { class: 'hidden' }, text.pattern), patterns))),
        end() {
            watch.disconnect();
            tray.terminate();
        }
    };
}
