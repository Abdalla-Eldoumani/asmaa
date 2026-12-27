import { books, namesData, whereLabels } from './names.js?v=6';
import { el, fill, link, plain } from './dom.js';
import { making } from './making.js';
import { groupOf, groups, papers, sheetOf, sheets } from './papers.js';
import { hadiths, surahs, verses } from './texts.js';
import { HIDDEN, PHONE, hiddenToday, idOfTheDay } from './today.js';
import { words } from './words.js';

const KEYS = Object.freeze({
    theme: 'asmaaTheme',
    language: 'asmaaLanguage',
    progress: 'asmaaProgress'
});

const EMPTY = Object.freeze({
    learned: [],
    dailyStreak: 0,
    lastVisit: null,
    quizzesTaken: 0,
    totalCorrect: 0,
    totalQuestions: 0,
    favorites: []
});

const state = {
    lang: 'en',
    theme: 'light',
    view: 'names',
    sheet: null,
    search: '',
    quiz: null,
    progress: { ...EMPTY }
};

const $ = id => document.getElementById(id);
const main = $('main');

const t = () => words[state.lang];
// some texts come twice, for one name and for two on a sheet
const say = (key, sheet) => (Array.isArray(t()[key]) ? t()[key][sheet?.double ? 1 : 0] : t()[key]);

/* ============================================================
   saved settings and progress
   localStorage can be off, full or hold anything at all
   ============================================================ */

function readStorage(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        /* the page works without it */
    }
}

function readProgress() {
    let saved;
    try {
        saved = JSON.parse(readStorage(KEYS.progress));
    } catch {
        saved = null;
    }
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) saved = {};
    const numbers = list => (Array.isArray(list) ? list.filter(n => Number.isInteger(n) && n >= 1 && n <= 99) : []);
    const count = value => (Number.isFinite(value) && value >= 0 ? value : 0);
    return {
        learned: numbers(saved.learned),
        dailyStreak: count(saved.dailyStreak),
        lastVisit: typeof saved.lastVisit === 'string' ? saved.lastVisit : null,
        quizzesTaken: count(saved.quizzesTaken),
        totalCorrect: count(saved.totalCorrect),
        totalQuestions: count(saved.totalQuestions),
        favorites: numbers(saved.favorites)
    };
}

const saveProgress = () => writeStorage(KEYS.progress, JSON.stringify(state.progress));

// The days in a row go up when the last visit was yesterday, and start again after a gap.
function countVisit() {
    const { progress } = state;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const last = progress.lastVisit && new Date(progress.lastVisit).toDateString();
    if (last === yesterday.toDateString()) progress.dailyStreak++;
    else if (last !== new Date().toDateString()) progress.dailyStreak = 1;
    progress.lastVisit = new Date().toISOString();
    saveProgress();
}

const has = (list, sheet) => sheet.numbers.every(n => state.progress[list].includes(n));
const isKnown = sheet => has('learned', sheet);

function mark(list, sheet, on) {
    const others = state.progress[list].filter(n => !sheet.numbers.includes(n));
    state.progress[list] = on ? [...others, ...sheet.numbers] : others;
    saveProgress();
}

/* ============================================================
   names and sheets
   ============================================================ */

const nameOf = number => namesData[number - 1];

// what is written on a sheet: one name, or two that are said together
function writtenOn(sheet) {
    const names = sheet.numbers.map(nameOf);
    const partner = names[0].pairedWith;
    return sheet.double && names.length === 1 ? [names[0], { ...partner, arabicPronunciation: partner.arabic }] : names;
}

const spoken = name => (state.lang === 'ar' ? name.arabicPronunciation : name.transliteration);
const together = (texts, joined = t().and) => (texts.length > 1 ? plain(joined, ...texts) : texts[0]);
const called = sheet => together(writtenOn(sheet).map(spoken));

const latin = sheet => el('p', { class: 'small' }, el('bdi', { lang: 'en' }, together(writtenOn(sheet).map(name => name.transliteration), state.lang === 'ar' ? words.en.and : t().and)));

const meanings = sheet => writtenOn(sheet).map(name => el('span', { class: 'means' }, name.meaning[state.lang]));

// The Hafs font draws U+0652 as the circle over letters that aren't said, so a sukoon is U+06E1 here.
// It only concerns al-Mu'tî, whose Arabic is from al-Bukhari. That's also why it can't be copied from a sheet.
const drawn = name => name.arabic.replaceAll('\u0652', '\u06e1');

// The picture for the wall, or a large one, which is another one on a phone. Without it a sheet is plain dyed paper.
function paper(sheet, size, onPhone) {
    const large = size !== 'wall';
    const picture = el('img', {
        class: 'paper',
        src: `papers/${sheet.id}-${size}.avif`,
        alt: '',
        decoding: 'async',
        loading: !large && 'lazy',
        fetchpriority: large && 'high',
        draggable: 'false',
        error: event => event.target.remove()
    });
    return size === onPhone ? picture : el('picture', {}, el('source', { media: PHONE, srcset: `papers/${sheet.id}-${onPhone}.avif` }), picture);
}

function sheetNode(sheet, { size = 'wall', onPhone = size === 'page' ? 'tall' : size, bare = false, tag = 'span', ...props } = {}) {
    const node = el(tag, { ...props, class: ['sheet', sheet.double && 'double', !bare && isKnown(sheet) && 'known'].filter(Boolean).join(' ') },
        !bare && paper(sheet, size, onPhone),
        el('span', { class: 'panel', dir: 'rtl' }, writtenOn(sheet).map((name, i) => [i > 0 && ' ',
            el('span', { class: 'name', lang: 'ar', 'data-words': name.arabic.split(' ').length, 'data-drawn': drawn(name) !== name.arabic }, drawn(name))])));
    node.style.setProperty('--paper', papers[sheet.paper]);
    return node;
}

function wall(list) {
    const whole = list === sheets;
    return el('ul', { class: 'wall' }, list.map(sheet => el('li', { class: sheet.double && 'double' },
        el('a', { href: `#study/${sheet.id}`, 'data-sheet': sheet.id },
            sheetNode(sheet, { onPhone: whole && sheet.wide ? 'wide' : 'wall' }),
            el('span', { class: 'label' },
                el('span', {}, called(sheet)),
                meanings(sheet),
                isKnown(sheet) && el('span', { class: 'hidden' }, say('known', sheet)))))));
}

/* ============================================================
   the names
   ============================================================ */

// "Sahih Muslim 179a" in the reader's language
function hadithName(ref) {
    const [, book, number] = ref.match(/^(.+) (\d+)/);
    return state.lang === 'ar' ? `${t().collections[book]} ${number}` : ref;
}

const HADITH = 'Sahih al-Bukhari 7392';
// the words of the Prophet ﷺ in it, without the chain and the notes around them
const saying = text => text.match(/["\u201c]([^"\u201d]+)["\u201d]/)[1].replace(/^[\s\u200f]+|[\s\u200f]+$/g, '');

function today() {
    if (hiddenToday()) return null;
    const sheet = sheetOf(idOfTheDay());
    const section = el('section', { class: 'today', 'aria-labelledby': 'todayTitle' },
        sheetNode(sheet, { size: 'page', tag: 'a', href: `#study/${sheet.id}`, 'data-sheet': sheet.id }),
        el('div', {},
            el('h1', { id: 'todayTitle' }, plain(say('today', sheet), called(sheet))),
            el('p', {}, meanings(sheet)),
            el('p', { class: 'actions' },
                el('a', { href: `#study/${sheet.id}`, 'data-sheet': sheet.id }, say('read', sheet)),
                el('button', {
                    class: 'quiet',
                    type: 'button',
                    click: () => {
                        writeStorage(HIDDEN, new Date().toDateString());
                        section.remove();
                        $('find').focus();
                    }
                }, t().hide))),
        el('figure', { class: 'promise' },
            el('blockquote', { class: 'arabic', lang: 'ar', dir: 'rtl' }, saying(hadiths[HADITH].ar)),
            state.lang === 'en' && el('blockquote', {}, saying(hadiths[HADITH].en)),
            el('figcaption', { class: 'small' }, fill(t().hadithBy, { hadith: link('https://sunnah.com/bukhari:7392', hadithName(HADITH)) }))));
    return section;
}

/* Drops case, accents, harakat, Quranic marks and alif letters, folds Arabic-Indic digits, and ignores
   spaces, hyphens and apostrophes, so a query typed without harakat, or as "al aleem", still finds its name.
   Alif goes because Uthmani spelling writes a long a as a dagger alif (a Quranic mark) where plain spelling
   writes an alif, and a query in either spelling has to match both. A lone hamza counts as a waw for the
   same reason, which only matters in ar-Ra'uf. In Latin letters ee, oo and dh are other people's spellings
   of the î, û and z used here. */
function fold(text) {
    return text.normalize('NFD')
        .replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640\u0627\u0671]/g, '')
        .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x660))
        .replace(/\u0621/g, '\u0648')
        .replace(/['\u2019\s-]/g, '')
        .toLowerCase()
        .replace(/ee/g, 'i').replace(/oo/g, 'u').replace(/dh/g, 'z');
}

function matching(query) {
    const term = fold(query);
    if (!term) return sheets;
    return sheets.filter(sheet => writtenOn(sheet).some(name =>
        [name.arabic, name.transliteration, name.meaning[state.lang], String(name.number ?? '')].some(field => fold(field).includes(term))));
}

function namesView() {
    const place = el('div');
    const show = () => {
        const list = matching(state.search);
        place.replaceChildren(list.length ? wall(list) : el('div', { class: 'nothing' },
            el('p', {}, t().noMatch),
            el('button', {
                class: 'quiet',
                type: 'button',
                click: () => {
                    input.value = state.search = '';
                    show();
                    input.focus();
                }
            }, t().clearSearch)));
        if (!list.length) announce(t().noMatch);
    };
    let wait;
    const input = el('input', {
        id: 'find',
        type: 'search',
        placeholder: t().findHint,
        autocomplete: 'off',
        input: () => {
            state.search = input.value;
            clearTimeout(wait);
            wait = setTimeout(show, 150);
        }
    });
    input.value = state.search;
    show();
    const first = today();
    return [
        first,
        el('section', { 'aria-labelledby': 'wallTitle' },
            el('div', { class: 'wall-head' },
                el('div', {},
                    el(first ? 'h2' : 'h1', { id: 'wallTitle' }, t().wall),
                    el('p', {}, t().wallText, sheets.some(isKnown) && ` ${t().framed}`)),
                el('div', { class: 'find' }, el('label', { for: 'find' }, t().find), input)),
            place)
    ];
}

/* ============================================================
   one name
   ============================================================ */

const list = items => new Intl.ListFormat(state.lang, { type: 'conjunction' }).format(items);

// "Al-Khattabi, Sha'n ad-Du'a' 57, 58", with a link on every page number
function cite(sources) {
    const cited = new Map();
    for (const source of sources) {
        const key = source.scholar + source.work;
        cited.set(key, [...(cited.get(key) ?? []), source]);
    }
    return [...cited.values()].map((pages, i) => {
        const [{ scholar, work }] = pages;
        const book = books.find(entry => entry.scholar === scholar && entry.work === work);
        const title = state.lang !== 'ar' ? (book ? `${scholar}, ${work}` : work) : book ? `${book.scholarAr}، ${book.workAr}` : t().collections[work];
        return [i > 0 && (state.lang === 'ar' ? '؛ ' : '; '), `${title} `, pages.map(({ ref, url }, j) => [j > 0 && (state.lang === 'ar' ? '، ' : ', '), link(url, el('bdi', {}, ref))])];
    });
}

// Words from `first` to `last` stand on the colour of the sheet's paper. The spaces of the verse stay as they are:
// the one before its number doesn't break.
function marked(text, ranges) {
    const pieces = [];
    let open = null;
    text.split(/(\s+)/).forEach((part, i) => {
        const word = i / 2;
        const inside = ranges.some(([first, last]) => word >= first && word <= last);
        if (inside && !open) pieces.push(open = el('mark'));
        if (!inside) open = null;
        (open ?? pieces)[open ? 'append' : 'push'](part);
    });
    return pieces;
}

function verseFigure(ref, numbers) {
    const [surah, ayah] = ref.split(':');
    const verse = verses[ref];
    const address = link(`https://quran.com/${surah}/${ayah}`, state.lang === 'ar' ? `${surahs[surah][1]} ${ayah}` : `${surahs[surah][0]} ${ref}`);
    return el('figure', {},
        el('blockquote', { class: 'verse', lang: 'ar', dir: 'rtl' }, marked(verse.ar, numbers.map(n => verse.about[n]).filter(Boolean))),
        state.lang !== 'ar' && el('blockquote', {}, verse[state.lang]),
        el('figcaption', { class: 'small' }, fill(t().verse, t().translator, { verse: address })));
}

function hadithFigure({ ref, text, url, grade }) {
    const { ar, en, by } = hadiths[ref];
    const from = ar.indexOf(text);
    const translated = state.lang === 'en' && en;
    const notes = [
        grade && plain(t().graded, t().grades?.[grade] ?? grade),
        translated ? plain(t().translatedBy, by) : t().elsewhere
    ].filter(Boolean);
    return el('figure', {},
        el('blockquote', { class: 'arabic', lang: 'ar', dir: 'rtl' }, ar.slice(0, from), el('mark', {}, text), ar.slice(from + text.length)),
        translated && el('blockquote', {}, en),
        el('figcaption', { class: 'small' }, link(url, hadithName(ref)), notes.map(note => `${state.lang === 'ar' ? '، ' : ', '}${note}`)));
}

// Where the names are found. Two names with the same words and the same verse say it once.
function whereFound(names) {
    const same = new Map();
    for (const name of names) {
        const { kind, note, near, sources } = name.where;
        const text = [whereLabels[kind][state.lang], note?.[state.lang]].filter(Boolean).join(' ');
        const places = [name.where, near].filter(place => place?.text);
        const key = text + places.map(place => place.ref + place.text);
        if (!same.has(key)) same.set(key, { text, places, sources, names: [] });
        same.get(key).names.push(name);
    }
    return [...same.values()].map(({ text, places, sources, names: group }) => [
        same.size > 1 && el('h3', {}, group.map(spoken).join(', ')),
        el('p', {}, text),
        el('p', { class: 'small' }, cite(sources)),
        places.map(place => (place.ref in verses ? verseFigure(place.ref, group.map(name => name.number)) : hadithFigure(place)))
    ]);
}

// First the names whose texts speak of each other, then the neighbours in al-Bayhaqi's chapter.
function closeTo(sheet) {
    const says = (name, other) => new RegExp(`(^|[^a-z'])${other.transliteration}(?![a-z'])`, 'i')
        .test(`${name.reflection.en} ${name.where.note?.en ?? ''}`);
    const compared = sheets.filter(other => other !== sheet && other.numbers.some(b => sheet.numbers.some(a =>
        says(nameOf(a), nameOf(b)) || says(nameOf(b), nameOf(a)))));
    const row = [...new Set(sheet.group.names.map(([number]) => sheetOf(number)))];
    const at = row.indexOf(sheet);
    const beside = [1, -1, 2, -2, 3, -3, 4, -4].map(step => row[at + step]).filter(Boolean);
    return [...new Set([...compared, ...beside])].slice(0, 4);
}

// where a name stands in al-Bayhaqi's book: [number, volume and page, page on Shamela]
const placeOf = number => groupOf(number).names.find(([n]) => n === number);
function leafOf(number) {
    const [, page, leaf] = placeOf(number);
    return link(`https://shamela.ws/book/9270/${leaf}`, state.lang === 'ar' ? `البيهقي، الأسماء والصفات ${page}` : `al-Bayhaqi, al-Asma' was-Sifat ${page}`);
}

function box(label, checked, change) {
    const input = el('input', { type: 'checkbox', change: () => change(input.checked) });
    input.checked = checked;
    return el('label', { class: 'box' }, input, el('span', {}, label));
}

function nameView() {
    const { sheet } = state;
    const listed = sheet.numbers.map(nameOf);
    const pair = listed[0].pairedWith;
    const at = sheets.indexOf(sheet);
    const big = sheetNode(sheet, { size: 'page', tag: 'div' });
    const [, page] = placeOf(sheet.id);
    const other = sheet.numbers.find(number => groupOf(number) !== sheet.group);
    const about = link('#about', t().aboutPage);
    const paperText = fill(t().paperText, t().patterns[sheet.group.pattern], t().papers[sheet.paper], list(sheet.mix.map(ink => t().inks[ink])));

    // the neighbours are ready when somebody goes on
    const size = matchMedia(PHONE).matches ? 'tall' : 'page';
    for (const near of [sheets[at + 1], sheets[at - 1]]) if (near) new Image().src = `papers/${near.id}-${size}.avif`;
    letSwipe(big);

    const turn = (step, key) => sheets[at + step] && el('a', {
        href: `#study/${sheets[at + step].id}`,
        rel: key === 'next' ? 'next' : 'prev',
        'data-turn': step,
        click: event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey) return;
            event.preventDefault();
            turnTo(step, true);
        }
    }, t()[key]);

    const article = el('article', { class: 'one' },
        big,
        el('div', { class: 'title' },
            el('div', {},
                el('h1', { tabindex: '-1' }, called(sheet)),
                state.lang === 'ar' && latin(sheet),
                el('p', {}, meanings(sheet))),
            el('div', { class: 'doing' },
                box(say('know', sheet), isKnown(sheet), on => {
                    mark('learned', sheet, on);
                    big.classList.toggle('known', on);
                    big.classList.toggle('ruling', on);
                }),
                box(t().favourite, has('favorites', sheet), on => mark('favorites', sheet, on)),
                el('nav', { class: 'turn', 'aria-label': plain(t().position, list(sheet.numbers.map(String))) },
                    turn(-1, 'previous'),
                    el('span', { class: 'small' }, plain(t().position, list(sheet.numbers.map(String)))),
                    turn(1, 'next')))),
        el('div', { class: 'columns' },
            el('section', {},
                el('h2', {}, t().scholars),
                listed.map(name => [
                    listed.length > 1 && el('h3', {}, spoken(name)),
                    el('p', {}, name.reflection[state.lang]),
                    el('p', { class: 'small' }, cite(name.sources))
                ]),
                pair && el('section', {},
                    el('h2', {}, t().together),
                    // the partner that isn't in the list has no spelling for reading
                    pair.number === null && el('p', {}, state.lang === 'ar'
                        ? plain(t().partner, pair.arabic, listed[0].arabicPronunciation)
                        : plain(t().partner, pair.transliteration, listed[0].transliteration.replace(/^A/, 'a'))),
                    el('p', {}, t().togetherText, ' ', cite(uniqueSources(listed.flatMap(name => name.pairedWith.sources))), '.'),
                    listed.filter(name => name.pairedWith.alone).map(name => el('p', {}, plain(t().alone, spoken(name)))))),
            el('section', {}, el('h2', {}, say('found', sheet)), whereFound(listed))),
        el('div', { class: 'columns' },
            el('section', {},
                el('h2', {}, say('near', sheet)),
                el('p', {}, say('nearText', sheet)),
                wall(closeTo(sheet))),
            el('section', {},
                el('h2', {}, t().paper),
                el('p', {}, paperText),
                el('p', {}, fill(page ? t().paperWhy : t().paperWhyLoose, t().beliefs[sheet.group.id], { about, leaf: leafOf(sheet.id) })),
                other && el('p', {}, fill(t().paperOther, spoken(nameOf(other)), t().beliefs[groupOf(other).id], { other: leafOf(other) })))));
    article.style.setProperty('--paper', papers[sheet.paper]);
    return article;
}

const uniqueSources = sources => [...new Map(sources.map(source => [source.url, source])).values()];

// Replaces the address, so that Back leaves the name in one step however far you went.
function turnTo(step, focus = false) {
    const next = sheets[sheets.indexOf(state.sheet) + step];
    if (!next) return;
    state.sheet = next;
    history.replaceState(history.state, '', `#study/${next.id}`);
    draw();
    // the link that was pressed is gone, so the same one on the new page takes its place, or the other at an end
    if (focus) (main.querySelector(`[data-turn="${step}"]`) ?? main.querySelector('[data-turn]')).focus({ preventScroll: true });
    else announce(called(next));
}

// In Arabic the next name is on the left.
const forward = step => (state.lang === 'ar' ? -step : step);

function letSwipe(node) {
    let start = null;
    node.addEventListener('pointerdown', event => {
        start = event.pointerType === 'mouse' ? null : event;
    });
    node.addEventListener('pointerup', event => {
        if (!start) return;
        const dx = event.clientX - start.clientX;
        const dy = event.clientY - start.clientY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > 2 * Math.abs(dy)) turnTo(forward(dx < 0 ? 1 : -1));
        start = null;
    });
}

/* ============================================================
   quiz
   ============================================================ */

const QUESTIONS = 10;

function shuffle(items) {
    for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
}

// A double sheet is asked with other double ones, so that the number of meanings gives nothing away.
function newQuiz() {
    return {
        at: 0,
        questions: shuffle([...sheets]).slice(0, QUESTIONS).map(sheet => {
            const others = sheets.filter(other => other !== sheet && other.double === sheet.double);
            return { sheet, options: shuffle([sheet, ...shuffle(others).slice(0, 3)]), picked: null };
        })
    };
}

function answer(option) {
    const { quiz, progress } = state;
    const question = quiz.questions[quiz.at];
    if (question.picked) return;
    question.picked = option;
    progress.totalQuestions++;
    if (option === question.sheet) progress.totalCorrect++;
    saveProgress();
    draw();
    announce(option === question.sheet ? t().right : `${t().wrong} ${together(writtenOn(question.sheet).map(name => name.meaning[state.lang]))}`);
    main.querySelector('.goOn').focus();
}

function quizView() {
    state.quiz ??= newQuiz();
    const { quiz } = state;
    if (quiz.at === quiz.questions.length) return quizResult(quiz);
    const { sheet, options, picked } = quiz.questions[quiz.at];
    return el('article', { class: 'quiz' },
        sheetNode(sheet, { size: 'page', tag: 'div' }),
        el('div', {},
            el('h1', { tabindex: '-1' }, say('question', sheet)),
            el('div', { class: 'asked' }, latin(sheet), el('p', { class: 'small' }, plain(t().position10, quiz.at + 1, quiz.questions.length))),
            el('ol', { class: 'answers', 'aria-label': t().answers }, options.map(option =>
                el('li', {}, el('button', {
                    type: 'button',
                    class: picked && option === sheet && 'correct',
                    'aria-disabled': picked && 'true',
                    click: () => answer(option)
                }, el('span', {}, meanings(option)), picked === option && option !== sheet && el('span', { class: 'small picked' }, t().picked))))),
            picked && el('p', { class: 'verdict' }, picked === sheet ? t().right : t().wrong),
            picked && el('button', {
                type: 'button',
                class: 'button goOn',
                click: () => {
                    quiz.at++;
                    if (quiz.at === quiz.questions.length) {
                        state.progress.quizzesTaken++;
                        saveProgress();
                    }
                    draw();
                    main.querySelector('h1').focus({ preventScroll: true });
                    scrollTo(0, 0);
                }
            }, quiz.at + 1 < quiz.questions.length ? t().nextQuestion : t().seeResult)));
}

function quizResult({ questions }) {
    const missed = questions.filter(({ sheet, picked }) => picked !== sheet).map(({ sheet }) => sheet);
    const right = questions.length - missed.length;
    const share = right / questions.length;
    return el('article', {},
        el('h1', { tabindex: '-1' }, plain(t().result, right, questions.length)),
        el('p', {}, plain(t().percent, Math.round(share * 100)), ' ', share === 1 ? t().all : share >= 0.8 ? t().most : share >= 0.6 ? t().some : t().few),
        el('p', { class: 'actions' }, el('button', {
            type: 'button',
            class: 'button',
            click: () => {
                state.quiz = newQuiz();
                draw();
                main.querySelector('h1').focus({ preventScroll: true });
            }
        }, t().again)),
        missed.length > 0 && el('section', { class: 'after' }, el('h2', {}, t().missed), wall(missed)));
}

/* ============================================================
   progress
   ============================================================ */

function progressView() {
    const { progress } = state;
    const known = new Set(progress.learned).size;
    const favourites = sheets.filter(sheet => has('favorites', sheet));
    const { quizzesTaken, totalCorrect, totalQuestions, dailyStreak } = progress;
    const quizzes = t().quizzes[quizzesTaken === 1 ? 0 : 1];
    return el('article', {},
        el('h1', { tabindex: '-1' }, known ? plain(t().youKnow, known) : t().youKnowNone),
        el('div', { class: 'facts' },
            !known && el('p', {}, t().howToMark),
            el('p', {}, dailyStreak > 1 ? plain(t().days, dailyStreak) : t().oneDay),
            el('p', {},
                quizzesTaken ? plain(quizzes, quizzesTaken) : t().noQuiz,
                totalQuestions > 0 && ` ${plain(t().answered, totalCorrect, totalQuestions, Math.round(totalCorrect / totalQuestions * 100))}`)),
        el('ul', { class: 'wall all', 'aria-label': t().allSheets }, sheets.map(sheet => el('li', { class: sheet.double && 'double' },
            el('a', { href: `#study/${sheet.id}`, 'data-sheet': sheet.id },
                sheetNode(sheet, { bare: !isKnown(sheet) }),
                el('span', { class: 'label' },
                    el('span', {}, called(sheet)),
                    el('span', { class: 'hidden' }, isKnown(sheet) ? say('known', sheet) : t().notKnown)))))),
        el('section', { class: 'after' },
            el('h2', {}, t().favourites),
            favourites.length ? wall(favourites) : el('p', {}, t().noFavourites)),
        el('p', { class: 'after' }, el('button', {
            type: 'button',
            class: 'button',
            click: () => {
                if (!confirm(t().confirm)) return;
                state.progress = { ...EMPTY, learned: [], favorites: [], lastVisit: new Date().toISOString() };
                saveProgress();
                draw();
                scrollTo(0, 0);
                main.querySelector('h1').focus();
                announce(t().cleared);
            }
        }, t().clear)));
}

/* ============================================================
   about
   ============================================================ */

function aboutView() {
    const text = t().aboutText;
    const arabic = state.lang === 'ar';
    const links = {
        hadith: link('https://sunnah.com/bukhari:7392', hadithName(HADITH)),
        muslim: link('https://sunnah.com/muslim:2677a', arabic ? 'صحيح مسلم 2677' : 'Sahih Muslim 2677a'),
        list: link('https://sunnah.com/tirmidhi:3507', arabic ? 'جامع الترمذي 3507' : "Jami' at-Tirmidhi 3507"),
        fath: link('https://shamela.ws/book/1673/6589', arabic ? 'فتح الباري 11/217' : 'Fath al-Bari 11/217'),
        muthla: link('https://shamela.ws/book/8874/18', arabic ? 'القواعد المثلى 14' : "al-Qawa'id al-Muthla 14"),
        badai: link('https://shamela.ws/book/145410/393', arabic ? 'بدائع الفوائد 1/295' : "Bada'i' al-Fawa'id 1/295"),
        bayhaqi: link('https://shamela.ws/book/9270/17', arabic ? 'الأسماء والصفات 1/35' : "al-Asma' was-Sifat 1/35"),
        jaffer: link('https://people.csail.mit.edu/jaffer/Marbling/Mathematics', text.jaffer),
        ebru: el('a', { href: 'https://tymm.meb.gov.tr/assets/pdf/ebru-i-ders-kitabi_20261002_115647_184.pdf', lang: 'tr', dir: 'ltr' }, text.ebru)
    };
    const paragraphs = texts => texts.map(paragraph => el('p', {}, fill(paragraph, links)));
    const tray = making(t());
    leave = tray.end;
    const count = kind => namesData.filter(name => name.where.kind === kind).length;
    return el('article', { class: 'about' },
        el('h1', { class: 'hidden', tabindex: '-1' }, t().about),
        el('div', { class: 'columns' },
            el('section', {},
                el('h2', {}, text.list),
                paragraphs(text.listText),
                el('ul', { class: 'kinds' }, Object.entries(text.kinds).map(([kind, says]) => el('li', {}, el('span', {}, count(kind)), ' ', el('span', {}, says)))),
                el('p', {}, text.kindsText)),
            el('section', {}, el('h2', {}, text.meanings), paragraphs(text.meaningsText))),
        el('section', { class: 'after' }, el('h2', {}, text.papers), el('div', { class: 'columns' }, text.papersText.map(paragraph => el('p', {}, paragraph))), tray.node),
        el('section', { class: 'after' },
            el('p', {}, fill(text.groups, links)),
            el('ul', { class: 'patterns' }, [...groups].reverse().map(group => {
                const sheet = sheets.find(entry => entry.group === group && !entry.double);
                const strip = el('a', { class: 'strip', href: `#study/${sheet.id}`, 'aria-label': called(sheet) },
                    el('img', { src: `papers/${sheet.id}-page.avif`, alt: '', loading: 'lazy', decoding: 'async', error: event => event.target.remove() }));
                strip.style.setProperty('--paper', papers[sheet.paper]);
                return el('li', {}, strip, el('div', {},
                    el('h3', {}, t().patterns[group.pattern]),
                    el('p', {}, text.patterns[group.pattern]),
                    el('p', { class: 'small' }, plain(text.groupLine, t().beliefs[group.id], group.names.length))));
            })),
            el('p', {}, fill(text.thanks, links))));
}

/* ============================================================
   putting a view on the page
   ============================================================ */

const VIEWS = { names: namesView, study: nameView, quiz: quizView, progress: progressView, about: aboutView };

function announce(text) {
    $('live').textContent = text;
}

function drawFrame() {
    const { lang, theme, view } = state;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dataset.theme = theme;
    $('skip').textContent = t().skip;
    $('mark').textContent = t().mark;
    $('languageLabel').textContent = t().language;
    $('language').value = lang;
    $('theme').textContent = theme === 'light' ? t().dark : t().light;
    $('theme').setAttribute('aria-label', theme === 'light' ? t().toDark : t().toLight);
    $('sections').setAttribute('aria-label', t().sections);
    for (const item of $('sections').children) {
        item.textContent = t()[item.dataset.view];
        if (item.dataset.view === view) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
    }
    const about = link('#about', t().aboutPage);
    $('footerSources').replaceChildren(...fill(t().footerSources, { list: link('https://sunnah.com/tirmidhi:3507', t().list), about }));
    $('footerCredit').replaceChildren(...fill(t().footerCredit, {
        author: el('a', { href: 'https://abdallaeldoumani.com', lang: 'en', dir: 'ltr' }, 'Abdalla Eldoumani'),
        code: link('https://github.com/Abdalla-Eldoumani/asmaa', t().code)
    }));
}

// what the open view still has running
let leave = null;

function draw() {
    leave?.();
    leave = null;
    drawFrame();
    main.replaceChildren(...[VIEWS[state.view]()].flat().filter(Boolean));
    const place = state.view === 'study' ? called(state.sheet) : state.view === 'names' ? '' : t()[state.view];
    document.title = place ? plain(t().pageTitle, place) : t().title;
}

/* The part of the address after # says which view is open: #study/14 is the sheet of name 14.
   Where every page in the browser's history was scrolled to is kept, so Back returns to the same place on the wall. */
history.scrollRestoration = 'manual';
const places = new Map();
let entry = 0;

function readAddress() {
    const [view, number] = location.hash.slice(1).split('/');
    state.view = Object.hasOwn(VIEWS, view) ? view : 'names';
    if (state.view !== 'study') return;
    const asked = Number(number);
    state.sheet = Number.isInteger(asked) && asked >= 1 && asked <= 99
        ? sheetOf(asked)
        : state.sheet ?? sheets.find(sheet => !isKnown(sheet)) ?? sheets[0];
    if (number !== String(state.sheet.id)) history.replaceState(history.state, '', `#study/${state.sheet.id}`);
}

// The sheet and the name on it grow out of the wall, and go back to it. `hold` gives them names for that.
function hold(sheet) {
    const node = [...main.querySelectorAll('.one > .sheet, a.sheet, [data-sheet] .sheet')]
        .filter(found => found.matches('.one > .sheet') || found.closest('[data-sheet]').dataset.sheet === String(sheet.id))
        .find(found => {
            const { top, bottom } = found.getBoundingClientRect();
            return bottom > 0 && top < innerHeight;
        });
    node?.style.setProperty('view-transition-name', 'sheet');
    node?.querySelector('.panel').style.setProperty('view-transition-name', 'panel');
}
const letGo = () => main.querySelectorAll('[style*="view-transition-name"]').forEach(node => node.style.removeProperty('view-transition-name'));

function follow() {
    const from = state.view;
    const scrolled = scrollY;
    const left = state.sheet;
    places.set(entry, scrolled);
    readAddress();
    const back = history.state?.entry != null;
    entry = history.state?.entry ?? Math.max(entry, ...places.keys()) + 1;
    history.replaceState({ entry }, '');

    const show = () => {
        draw();
        scrollTo({ top: places.get(entry) ?? 0, behavior: 'instant' });
        const beside = back && from === 'study' && main.querySelector(`.wall [data-sheet="${left.id}"]`);
        if (beside) {
            // Previous and Next can have led far away from the sheet that was pressed
            const { top, bottom } = beside.getBoundingClientRect();
            if (top < 0 || bottom > innerHeight) beside.scrollIntoView({ block: 'center' });
        }
        const target = beside || main.querySelector('h1');
        if (!beside) target.tabIndex = -1;
        target.focus({ preventScroll: true });
    };

    const opened = state.view === 'study' && from !== 'study';
    const closed = from === 'study' && state.view !== 'study';
    const sheet = opened ? state.sheet : left;
    // on a phone two names stand beside each other on the wall and one above the other on their page, so they can't grow
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches || (sheet?.double && matchMedia(PHONE).matches);
    if (!document.startViewTransition || still || !(opened || closed)) return show();
    hold(sheet);
    document.startViewTransition(() => {
        show();
        hold(sheet);
    }).finished.finally(letGo);
}

// The arrow keys turn to the neighbour, unless they're needed for something else.
addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (state.view === 'study' && ['ArrowLeft', 'ArrowRight'].includes(event.key) && !event.target.closest('select, input[type="search"]')) {
        turnTo(forward(event.key === 'ArrowRight' ? 1 : -1));
    }
    if (state.view === 'quiz' && /^[1-4]$/.test(event.key) && !event.target.closest('select')) {
        main.querySelectorAll('.answers button')[event.key - 1]?.click();
    }
});

/* ============================================================
   start
   ============================================================ */

const savedTheme = readStorage(KEYS.theme);
const savedLanguage = readStorage(KEYS.language);
state.theme = ['light', 'dark'].includes(savedTheme) ? savedTheme : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
state.lang = savedLanguage in words ? savedLanguage : 'en';
state.progress = readProgress();
countVisit();

$('language').addEventListener('change', event => {
    state.lang = event.target.value;
    writeStorage(KEYS.language, state.lang);
    draw();
});
$('theme').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    writeStorage(KEYS.theme, state.theme);
    drawFrame();
});
// following the link would put its own address where the view is named
$('skip').addEventListener('click', event => {
    event.preventDefault();
    main.focus();
});
addEventListener('hashchange', follow);
addEventListener('pagehide', () => history.replaceState({ entry, y: scrollY }, ''));

// the names stay readable without a connection
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

entry = history.state?.entry ?? 0;
readAddress();
draw();
scrollTo({ top: history.state?.y ?? 0, behavior: 'instant' });
history.replaceState({ entry }, '');
