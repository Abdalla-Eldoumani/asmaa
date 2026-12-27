// Which sheet is today's, and the picture that the open page needs first. This file doesn't wait for the others,
// so the picture is on its way before the names are here.
export const PHONE = '(max-width: 42rem)';

// a sheet is called after its first name, and these are the second ones
const SECOND = [21, 23, 25, 59, 61, 72, 74, 76, 82, 92];
export const ids = Array.from({ length: 99 }, (_, i) => i + 1).filter(n => !SECOND.includes(n));

// Counts calendar days from a fixed date, so a new year or a clock change never repeats or skips a sheet.
export function idOfTheDay(date = new Date()) {
    const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
    return ids[day % ids.length];
}

// localStorage can be off
export function read(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

export const HIDDEN = 'asmaaDailyDismissed';
export const hiddenToday = () => read(HIDDEN) === new Date().toDateString();

if ('document' in globalThis) {
    const preload = props => document.head.append(Object.assign(document.createElement('link'), { rel: 'preload', ...props }));
    const [view, number] = location.hash.slice(1).split('/');
    const elsewhere = ['quiz', 'progress', 'about'].includes(view) || hiddenToday();
    const first = view === 'study' ? ids.findLast(id => id <= number) : elsewhere ? null : idOfTheDay();
    if (first) {
        for (const [size, media] of [['tall', PHONE], ['page', `not all and ${PHONE}`]]) {
            preload({ as: 'image', type: 'image/avif', media, href: `papers/${first}-${size}.avif`, fetchPriority: 'high' });
        }
    }
    if (read('asmaaLanguage') === 'ar') preload({ as: 'font', type: 'font/woff2', crossOrigin: '', href: 'fonts/scheherazade-new-arabic.woff2' });
}
