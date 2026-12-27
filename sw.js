// Keeps the site for when there is no connection. The names, the texts and the fonts are kept on the first visit.
// A paper is kept once it was seen, and without it a sheet is plain and the name is still there.
const STORE = 'asmaa-1';
const PAGE = [
    './', 'first.js', 'styles.css?v=6', 'script.js?v=7', 'names.js?v=6', 'papers.js', 'texts.js', 'words.js', 'dom.js', 'today.js',
    'making.js', 'tray.js', 'marbling.js', 'icon-32.png',
    'fonts/hafs.woff2', 'fonts/gentium-book-plus-latin.woff2', 'fonts/scheherazade-new-arabic.woff2'
];

addEventListener('install', event => {
    event.waitUntil(caches.open(STORE).then(store => store.addAll(PAGE)).then(() => skipWaiting()));
});

addEventListener('activate', event => {
    event.waitUntil(caches.keys()
        .then(names => Promise.all(names.filter(name => name !== STORE).map(name => caches.delete(name))))
        .then(() => clients.claim()));
});

async function keep(request, answer) {
    if (answer.ok) await (await caches.open(STORE)).put(request, answer.clone());
    return answer;
}

addEventListener('fetch', event => {
    const { request } = event;
    if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
    const fresh = () => fetch(request).then(answer => keep(request, answer));
    // papers and fonts never change under the same name, everything else is asked for first
    if (/\.(avif|woff2|png)$/.test(new URL(request.url).pathname)) {
        event.respondWith(caches.match(request).then(kept => kept ?? fresh()));
        return;
    }
    // without a connection a visit to any address gets the page, and a missing file stays missing
    event.respondWith(fresh().catch(async () => {
        const kept = await caches.match(request);
        return kept ?? (request.mode === 'navigate' ? caches.match('./') : Response.error());
    }));
});
