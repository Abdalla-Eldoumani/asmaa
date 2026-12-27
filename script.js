import { namesData } from './names.js?v=5';

const STORAGE_KEYS = Object.freeze({
    theme: 'asmaaTheme',
    language: 'asmaaLanguage',
    progress: 'asmaaProgress',
    dailyDismissed: 'asmaaDailyDismissed'
});

const DEFAULT_PROGRESS = Object.freeze({
    learned: [],
    dailyStreak: 0,
    lastVisit: null,
    quizzesTaken: 0,
    totalCorrect: 0,
    totalQuestions: 0,
    favorites: []
});

const namesByNumber = new Map(namesData.map(n => [n.number, n]));

let favoritesSet = new Set();
let learnedSet = new Set();

/* call after any change to progress.favorites or progress.learned */
function rebuildLookupSets() {
    favoritesSet = new Set(appState.progress.favorites);
    learnedSet = new Set(appState.progress.learned);
}

function debounce(fn, delay) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

const SVG_NS = 'http://www.w3.org/2000/svg';

function icon(name) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', `icon icon-${name}`);
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', `#icon-${name}`);
    svg.appendChild(use);
    return svg;
}

function labelName(name) {
    return appState.currentLang === 'ar' ? name.arabic : name.transliteration;
}

function visuallyHidden(text) {
    const span = document.createElement('span');
    span.className = 'visually-hidden';
    span.textContent = text;
    return span;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

let appState = {
    currentLang: 'en',
    currentView: 'browse',
    currentTheme: 'light',
    currentStudyIndex: 0,
    searchTerm: '',
    quiz: null,
    progress: { ...DEFAULT_PROGRESS, learned: [], favorites: [] }
};

const translations = {
    en: {
        browse: 'Browse',
        study: 'Study',
        quiz: 'Quiz',
        progress: 'Progress',
        search: 'Search by name, meaning, or number',
        skipToContent: 'Skip to content',
        language: 'Language',
        sections: 'Sections',
        searchLabel: 'Search names',
        themeToDark: 'Switch to dark mode',
        themeToLight: 'Switch to light mode',
        favoriteName: 'Favorite: {name}',
        previous: 'Previous',
        next: 'Next',
        learnedMark: 'Learned',
        learnedToggle: 'I have learned this name',
        learned: 'Names learned',
        streak: 'Day streak',
        accuracy: 'Quiz accuracy',
        quizzesTaken: 'Quizzes completed',
        allNames: 'All 99 names',
        starLabel: '{number}, {name}, {state}',
        starLearned: 'learned',
        starNotLearned: 'not learned yet',
        todaysName: "Today's name",
        studyThisName: 'Study this name',
        hideUntilTomorrow: 'Hide until tomorrow',
        whatIsTheMeaning: 'What is the meaning of this name?',
        nextQuestion: 'Next question',
        quizComplete: 'Quiz complete',
        correctAnswer: 'Correct',
        correctAnswerWas: 'The correct answer: {answer}',
        quizProgress: 'Quiz progress',
        answerOptions: 'Answer options',
        clearProgress: 'Clear all progress',
        confirmClear: 'Are you sure you want to clear all your progress? This cannot be undone.',
        progressCleared: 'All progress has been cleared',
        studyButton: 'Study',
        favorites: 'Favorite names',
        noFavorites: 'No favorite names yet',
        noMatches: 'No name matches that.',
        clearSearch: 'Clear the search',
        footerSources: "The list follows {hadith}, graded da'if at sunnah.com, with al-Ahad added at 67. Each reflection names the scholar it comes from, and {file} gives the book and the page.",
        footerHadith: "Jami' at-Tirmidhi 3507",
        footerCredit: 'Made by {author}. {source}.',
        footerSource: 'Source on GitHub',
        startNewQuiz: 'Start a new quiz',
        questionsFormat: 'Question {current} of {total}',
        perfectScore: "Perfect. Ma sha'a Allah",
        excellentScore: 'Excellent work',
        goodScore: 'Good job. Keep learning',
        keepPracticing: "Keep practicing, you'll improve"
    },
    ar: {
        browse: 'تصفح',
        study: 'دراسة',
        quiz: 'اختبار',
        progress: 'التقدم',
        search: 'ابحث بالاسم أو المعنى أو الرقم',
        skipToContent: 'انتقل إلى المحتوى',
        language: 'اللغة',
        sections: 'الأقسام',
        searchLabel: 'ابحث في الأسماء',
        themeToDark: 'التبديل إلى الوضع الداكن',
        themeToLight: 'التبديل إلى الوضع الفاتح',
        favoriteName: 'المفضلة: {name}',
        previous: 'السابق',
        next: 'التالي',
        learnedMark: 'محفوظ',
        learnedToggle: 'حفظت هذا الاسم',
        learned: 'الأسماء المحفوظة',
        streak: 'الأيام المتتالية',
        accuracy: 'دقة الاختبار',
        quizzesTaken: 'الاختبارات المكتملة',
        allNames: 'جميع الأسماء',
        starLabel: '{number}، {name}، {state}',
        starLearned: 'محفوظ',
        starNotLearned: 'لم يُحفظ بعد',
        todaysName: 'اسم اليوم',
        studyThisName: 'ادرس هذا الاسم',
        hideUntilTomorrow: 'إخفاء حتى الغد',
        whatIsTheMeaning: 'ما معنى هذا الاسم؟',
        nextQuestion: 'السؤال التالي',
        quizComplete: 'اكتمل الاختبار',
        correctAnswer: 'إجابة صحيحة',
        correctAnswerWas: 'الإجابة الصحيحة: {answer}',
        quizProgress: 'تقدم الاختبار',
        answerOptions: 'خيارات الإجابة',
        clearProgress: 'مسح كل التقدم',
        confirmClear: 'هل أنت متأكد من أنك تريد مسح كل تقدمك؟ لا يمكن التراجع عن هذا.',
        progressCleared: 'تم مسح جميع التقدم',
        studyButton: 'ادرس',
        favorites: 'الأسماء المفضلة',
        noFavorites: 'لا توجد أسماء مفضلة بعد',
        noMatches: 'لا يوجد اسم يطابق بحثك.',
        clearSearch: 'امسح البحث',
        footerSources: 'تتبع القائمة {hadith}، وهو مصنّف ضعيفًا في sunnah.com، وأُضيف إليها الأحد برقم 67. وكل تأمل يذكر العالم الذي أُخذ منه، وفي {file} الكتاب والصفحة.',
        footerHadith: 'حديث جامع الترمذي 3507',
        footerCredit: 'من إعداد {author}. {source}.',
        footerSource: 'الشيفرة المصدرية',
        startNewQuiz: 'ابدأ اختبارًا جديدًا',
        questionsFormat: 'السؤال {current} من {total}',
        perfectScore: 'ممتاز. ما شاء الله',
        excellentScore: 'عمل ممتاز',
        goodScore: 'عمل جيد. استمر في التعلم',
        keepPracticing: 'استمر في الممارسة، ستتحسن'
    },
    fr: {
        browse: 'Parcourir',
        study: 'Étudier',
        quiz: 'Quiz',
        progress: 'Progrès',
        search: 'Rechercher par nom, signification ou numéro',
        skipToContent: 'Aller au contenu',
        language: 'Langue',
        sections: 'Sections',
        searchLabel: 'Rechercher un nom',
        themeToDark: 'Passer au mode sombre',
        themeToLight: 'Passer au mode clair',
        favoriteName: 'Favori\u00a0: {name}',
        previous: 'Précédent',
        next: 'Suivant',
        learnedMark: 'Appris',
        learnedToggle: "J'ai appris ce nom",
        learned: 'Noms appris',
        streak: 'Série de jours',
        accuracy: 'Précision du quiz',
        quizzesTaken: 'Quiz terminés',
        allNames: 'Les 99 noms',
        starLabel: '{number}, {name}, {state}',
        starLearned: 'appris',
        starNotLearned: 'pas encore appris',
        todaysName: 'Le nom du jour',
        studyThisName: 'Étudier ce nom',
        hideUntilTomorrow: "Masquer jusqu'à demain",
        whatIsTheMeaning: 'Quelle est la signification de ce nom\u00a0?',
        nextQuestion: 'Question suivante',
        quizComplete: 'Quiz terminé',
        correctAnswer: 'Bonne réponse',
        correctAnswerWas: 'La bonne réponse\u00a0: {answer}',
        quizProgress: 'Progression du quiz',
        answerOptions: 'Choix de réponse',
        clearProgress: 'Effacer tous les progrès',
        confirmClear: 'Êtes-vous sûr de vouloir effacer tous vos progrès\u00a0? Cela ne peut pas être annulé.',
        progressCleared: 'Tous les progrès ont été effacés',
        studyButton: 'Étudier',
        favorites: 'Noms favoris',
        noFavorites: 'Pas encore de noms favoris',
        noMatches: 'Aucun nom ne correspond.',
        clearSearch: 'Effacer la recherche',
        footerSources: "La liste suit {hadith}, classé da'if sur sunnah.com, avec al-Ahad ajouté au numéro 67. Chaque réflexion nomme le savant dont elle vient, et {file} donne le livre et la page.",
        footerHadith: "le hadith 3507 de Jami' at-Tirmidhi",
        footerCredit: 'Fait par {author}. {source}.',
        footerSource: 'Code source sur GitHub',
        startNewQuiz: 'Commencer un nouveau quiz',
        questionsFormat: 'Question {current} sur {total}',
        perfectScore: "Parfait. Ma sha'a Allah",
        excellentScore: 'Excellent travail',
        goodScore: 'Bon travail. Continuez à apprendre',
        keepPracticing: 'Continuez à pratiquer, vous vous améliorerez'
    }
};

/* ============================================================
   storage helpers
   localStorage may be unavailable (private mode, disabled, full)
   or contain tampered/stale data; every read defends both shape
   and parse failures
   ============================================================ */

function readStorage(key) {
    try {
        return localStorage.getItem(key);
    } catch (err) {
        return null;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (err) {
        /* private mode or quota exceeded; persistence is best-effort */
    }
}

function readProgress() {
    const raw = readStorage(STORAGE_KEYS.progress);
    if (!raw) return { ...DEFAULT_PROGRESS, learned: [], favorites: [] };

    let parsed;
    try {
        parsed = JSON.parse(raw);
    } catch (err) {
        return { ...DEFAULT_PROGRESS, learned: [], favorites: [] };
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { ...DEFAULT_PROGRESS, learned: [], favorites: [] };
    }

    const onlyIntegers = arr => arr.filter(n => Number.isInteger(n) && n >= 1 && n <= 99);

    return {
        learned: Array.isArray(parsed.learned) ? onlyIntegers(parsed.learned) : [],
        dailyStreak: Number.isFinite(parsed.dailyStreak) && parsed.dailyStreak >= 0
            ? parsed.dailyStreak
            : 0,
        lastVisit: typeof parsed.lastVisit === 'string' ? parsed.lastVisit : null,
        quizzesTaken: Number.isFinite(parsed.quizzesTaken) && parsed.quizzesTaken >= 0
            ? parsed.quizzesTaken
            : 0,
        totalCorrect: Number.isFinite(parsed.totalCorrect) && parsed.totalCorrect >= 0
            ? parsed.totalCorrect
            : 0,
        totalQuestions: Number.isFinite(parsed.totalQuestions) && parsed.totalQuestions >= 0
            ? parsed.totalQuestions
            : 0,
        favorites: Array.isArray(parsed.favorites) ? onlyIntegers(parsed.favorites) : []
    };
}

function readTheme() {
    const raw = readStorage(STORAGE_KEYS.theme);
    return raw === 'light' || raw === 'dark' ? raw : null;
}

function readLanguage() {
    const raw = readStorage(STORAGE_KEYS.language);
    return raw === 'en' || raw === 'ar' || raw === 'fr' ? raw : null;
}

/* ============================================================
   bootstrap
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    loadProgress();
    rebuildLookupSets();
    initializeEventListeners();
    applyTheme();
    applyDirection();
    window.addEventListener('hashchange', readAddress);
    readAddress();
});

/* where the list was when it was left, to come back to with Back */
let browseScroll = 0;

/* the address names the view (#study/14, #quiz, #progress), so Back, reload and
   a shared link work; anything else is Browse */
function readAddress() {
    const from = appState.currentView;
    if (from === 'browse') browseScroll = window.scrollY;

    const [view, number] = location.hash.slice(1).split('/');
    appState.currentView = ['study', 'quiz', 'progress'].includes(view) ? view : 'browse';
    if (view === 'study' && namesByNumber.has(Number(number))) {
        appState.currentStudyIndex = Number(number) - 1;
    }
    setActiveTab(appState.currentView);
    renderView();
    if (appState.currentView !== from) {
        window.scrollTo(0, appState.currentView === 'browse' ? browseScroll : 0);
    }
}

function loadSettings() {
    const savedTheme = readTheme();
    const savedLang = readLanguage();
    const prefersDark = window.matchMedia
        && window.matchMedia('(prefers-color-scheme: dark)').matches;

    appState.currentTheme = savedTheme ?? (prefersDark ? 'dark' : 'light');
    appState.currentLang = savedLang ?? 'en';
}

function saveSettings() {
    writeStorage(STORAGE_KEYS.theme, appState.currentTheme);
    writeStorage(STORAGE_KEYS.language, appState.currentLang);
}

function applyTheme() {
    document.documentElement.dataset.theme = appState.currentTheme;
    updateThemeToggle();
}

function updateThemeToggle() {
    const t = translations[appState.currentLang];
    const toggle = document.getElementById('themeToggle');
    const isLight = appState.currentTheme === 'light';
    toggle.querySelector('use').setAttribute('href', isLight ? '#icon-moon' : '#icon-sun');
    toggle.setAttribute('aria-label', isLight ? t.themeToDark : t.themeToLight);
}

function applyDirection() {
    document.documentElement.dir = appState.currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = appState.currentLang;
}

/**
 * Hydrate progress and update the daily-streak. A streak increments only when
 * the previous visit was the calendar day immediately before today; otherwise
 * it resets to 1.
 */
function loadProgress() {
    appState.progress = readProgress();

    const today = new Date().toDateString();
    const lastVisit = appState.progress.lastVisit;

    if (lastVisit) {
        const lastDate = new Date(lastVisit).toDateString();
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);

        if (lastDate === yesterday.toDateString()) {
            appState.progress.dailyStreak++;
        } else if (lastDate !== today) {
            appState.progress.dailyStreak = 1;
        }
    } else {
        appState.progress.dailyStreak = 1;
    }

    appState.progress.lastVisit = new Date().toISOString();
    saveProgress();
}

function saveProgress() {
    writeStorage(STORAGE_KEYS.progress, JSON.stringify(appState.progress));
}

function clearAllProgress() {
    const t = translations[appState.currentLang];
    if (confirm(t.confirmClear)) {
        appState.progress = {
            ...DEFAULT_PROGRESS,
            learned: [],
            favorites: [],
            lastVisit: new Date().toISOString()
        };
        rebuildLookupSets();
        saveProgress();
        renderProgress();
        showNotification(t.progressCleared);
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.setAttribute('role', 'status');
    notification.textContent = message;
    document.body.appendChild(notification);

    requestAnimationFrame(() => notification.classList.add('show'));

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function toggleFavorite(nameNumber) {
    const index = appState.progress.favorites.indexOf(nameNumber);
    if (index > -1) {
        appState.progress.favorites.splice(index, 1);
    } else {
        appState.progress.favorites.push(nameNumber);
    }
    rebuildLookupSets();
    saveProgress();
    document.querySelectorAll(`.name-card[data-number="${nameNumber}"]`)
        .forEach(updateCardState);
    if (appState.currentView === 'study') renderStudyView();
    if (appState.currentView === 'progress') {
        renderProgress();
        /* unfavouriting here removes the card that held focus */
        if (document.activeElement === document.body) {
            document.getElementById('favoritesHeading').focus();
        }
    }
}

/* ============================================================
   event wiring
   ============================================================ */

function initializeEventListeners() {
    document.getElementById('languageSelector').addEventListener('change', (e) => {
        appState.currentLang = e.target.value;
        applyDirection();
        saveSettings();
        renderView();
    });

    document.getElementById('themeToggle').addEventListener('click', () => {
        appState.currentTheme = appState.currentTheme === 'light' ? 'dark' : 'light';
        applyTheme();
        saveSettings();
    });

    document.getElementById('sectionsNav').addEventListener('click', (e) => {
        const tab = e.target.closest('.nav-tab');
        if (!tab) return;
        if (tab.dataset.view === 'study') studyName(appState.currentStudyIndex);
        else location.hash = tab.dataset.view;
    });

    /* following the link would put its own fragment where the view is named */
    document.getElementById('skipLink').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('main-content').focus();
    });

    const debouncedRender = debounce(renderNamesGrid, 180);
    document.getElementById('searchBar').addEventListener('input', (e) => {
        appState.searchTerm = e.target.value;
        debouncedRender();
    });

    document.getElementById('namesGrid').addEventListener('click', handleGridClick);
    document.getElementById('progressGrid').addEventListener('click', handleGridClick);

    const prevBtn = document.getElementById('prevName');
    const nextBtn = document.getElementById('nextName');

    /* reaching the first or last name disables the button that holds focus,
       so focus moves to its partner instead of dropping to the page */
    prevBtn.addEventListener('click', () => {
        if (appState.currentStudyIndex > 0) showName(appState.currentStudyIndex - 1);
        if (prevBtn.disabled) nextBtn.focus();
    });

    nextBtn.addEventListener('click', () => {
        if (appState.currentStudyIndex < namesData.length - 1) showName(appState.currentStudyIndex + 1);
        if (nextBtn.disabled) prevBtn.focus();
    });

    document.getElementById('dailyStudy').addEventListener('click', () => {
        studyName(dailyNameIndex());
    });

    document.getElementById('dailyDismiss').addEventListener('click', () => {
        writeStorage(STORAGE_KEYS.dailyDismissed, new Date().toDateString());
        document.getElementById('dailyName').hidden = true;
        document.getElementById('searchBar').focus();
    });

    document.getElementById('nextQuestion').addEventListener('click', nextQuestion);

    document.getElementById('restartQuiz').addEventListener('click', () => {
        startQuiz();
        renderQuiz();
        document.getElementById('quizPrompt').focus();
    });

    document.getElementById('quizOptions').addEventListener('click', (e) => {
        const option = e.target.closest('.quiz-option');
        if (option) answerQuestion(Number(option.dataset.number));
    });

    const starGrid = document.getElementById('starGrid');
    starGrid.addEventListener('click', (e) => {
        const cell = e.target.closest('.star-cell');
        if (cell) studyName(Number(cell.dataset.index));
    });
    starGrid.addEventListener('mouseover', (e) => showStarCaption(e.target.closest('.star-cell')));
    starGrid.addEventListener('focusin', (e) => showStarCaption(e.target.closest('.star-cell')));
    starGrid.addEventListener('mouseleave', () => showStarCaption(null));
    starGrid.addEventListener('focusout', (e) => {
        if (!starGrid.contains(e.relatedTarget)) showStarCaption(null);
    });

    document.getElementById('clearProgress').addEventListener('click', clearAllProgress);

    document.getElementById('studyFavorite').addEventListener('click', () => {
        toggleFavorite(namesData[appState.currentStudyIndex].number);
    });

    document.getElementById('studyLearned').addEventListener('change', (e) => {
        setLearned(namesData[appState.currentStudyIndex].number, e.target.checked);
    });

    document.addEventListener('keydown', (e) => {
        if (appState.currentView !== 'study') return;
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.target.closest('input, select, textarea')) return;

        /* in Arabic the next name sits to the left, so the arrows swap */
        const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (!step) return;
        const index = appState.currentStudyIndex + (appState.currentLang === 'ar' ? -step : step);
        if (index >= 0 && index < namesData.length) showName(index);
    });
}

function handleGridClick(e) {
    const studyBtn = e.target.closest('.btn-study');
    if (studyBtn) {
        e.stopPropagation();
        studyName(parseInt(studyBtn.dataset.index, 10));
        return;
    }
    const favBtn = e.target.closest('.btn-favorite');
    if (favBtn) {
        e.stopPropagation();
        toggleFavorite(parseInt(favBtn.dataset.number, 10));
        return;
    }
    const card = e.target.closest('.name-card');
    if (card) {
        const btn = card.querySelector('.btn-study');
        if (btn) studyName(parseInt(btn.dataset.index, 10));
    }
}

function setActiveTab(viewName) {
    document.querySelectorAll('.nav-tab').forEach(tab => {
        if (tab.dataset.view === viewName) tab.setAttribute('aria-current', 'page');
        else tab.removeAttribute('aria-current');
    });
}

/* ============================================================
   view rendering
   ============================================================ */

function renderView() {
    document.querySelectorAll('.view-content').forEach(view => {
        view.classList.remove('is-active');
    });

    const viewMap = {
        browse: { selector: '.browse-view', render: renderBrowse },
        study: { selector: '.study-view', render: renderStudyView },
        quiz: { selector: '.quiz-view', render: renderQuiz },
        progress: { selector: '.progress-view', render: renderProgress }
    };

    const target = viewMap[appState.currentView];
    if (target) {
        const el = document.querySelector(target.selector);
        if (el) el.classList.add('is-active');
        target.render();
    }

    updateUIText();
}

function updateUIText() {
    const t = translations[appState.currentLang];

    document.getElementById('skipLink').textContent = t.skipToContent;
    document.getElementById('languageLabel').textContent = t.language;
    document.getElementById('languageSelector').value = appState.currentLang;
    updateThemeToggle();

    document.getElementById('sectionsNav').setAttribute('aria-label', t.sections);
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.textContent = t[tab.dataset.view];
    });
    document.querySelectorAll('.view-content').forEach(section => {
        section.setAttribute('aria-label', t[section.dataset.view]);
    });

    document.getElementById('searchLabel').textContent = t.searchLabel;
    document.getElementById('searchBar').placeholder = t.search;

    document.getElementById('prevName').textContent = t.previous;
    document.getElementById('nextName').textContent = t.next;
    document.getElementById('studyLearnedLabel').textContent = t.learnedToggle;

    document.getElementById('dailyNameTitle').textContent = t.todaysName;
    document.getElementById('dailyStudy').textContent = t.studyThisName;
    document.getElementById('dailyDismiss').textContent = t.hideUntilTomorrow;

    document.getElementById('nextQuestion').textContent = t.nextQuestion;
    document.getElementById('restartQuiz').textContent = t.startNewQuiz;
    document.getElementById('quizResultsTitle').textContent = t.quizComplete;
    document.getElementById('quizProgressBar').setAttribute('aria-label', t.quizProgress);
    document.getElementById('quizOptions').setAttribute('aria-label', t.answerOptions);

    setSentence('footerSources', t.footerSources, {
        hadith: { text: t.footerHadith, href: 'https://sunnah.com/tirmidhi:3507' },
        file: { text: 'names.js', href: 'https://github.com/Abdalla-Eldoumani/asmaa/blob/master/names.js', lang: 'en' }
    });
    setSentence('footerCredit', t.footerCredit, {
        author: { text: 'Abdalla Eldoumani', href: 'https://abdallaeldoumani.com', lang: 'en' },
        source: { text: t.footerSource, href: 'https://github.com/Abdalla-Eldoumani/asmaa' }
    });
}

/* fills each {name} in a sentence with its link */
function setSentence(id, sentence, links) {
    const parts = sentence.split(/\{(\w+)\}/).map((part, index) => {
        if (index % 2 === 0) return part;
        const { text, href, lang } = links[part];
        const link = document.createElement('a');
        link.textContent = text;
        link.href = href;
        if (lang) {
            link.lang = lang;
            link.dir = 'ltr';
        }
        return link;
    });
    document.getElementById(id).replaceChildren(...parts);
}

/* ============================================================
   browse view
   ============================================================ */

function renderBrowse() {
    renderDailyName();
    renderNamesGrid();
}

/* drops case, accents, harakat, Quranic marks and alif letters, folds
   Arabic-Indic digits, and ignores spaces, hyphens and apostrophes, so a
   query typed without harakat, or as "al aleem", still finds its name.
   Alif goes because Uthmani spelling writes a long a as a dagger alif
   (a Quranic mark) where plain spelling writes an alif, and a query in
   either spelling has to match both. A lone hamza counts as a waw for the
   same reason, which only matters in ar-Ra'uf. In Latin letters ee, oo and
   dh are other people's spellings of the î, û and z used here */
function foldForSearch(text) {
    return text.normalize('NFD')
        .replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640\u0627\u0671]/g, '')
        .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x660))
        .replace(/\u0621/g, '\u0648')
        .replace(/['\u2019\s-]/g, '')
        .toLowerCase()
        .replace(/ee/g, 'i').replace(/oo/g, 'u').replace(/dh/g, 'z');
}

function renderNamesGrid() {
    const grid = document.getElementById('namesGrid');
    const term = foldForSearch(appState.searchTerm);
    const filtered = term
        ? namesData.filter(name =>
            [name.arabic, name.transliteration, name.meaning[appState.currentLang], String(name.number)]
                .some(field => foldForSearch(field).includes(term)))
        : namesData;

    const fragment = document.createDocumentFragment();
    filtered.forEach(name => fragment.appendChild(createNameCard(name)));
    grid.replaceChildren(fragment);
    grid.hidden = filtered.length === 0;
    renderNoMatches(grid.hidden);
}

function renderNoMatches(show) {
    const region = document.getElementById('noMatches');
    if (!show) {
        region.replaceChildren();
        return;
    }
    const t = translations[appState.currentLang];
    const message = document.createElement('p');
    message.textContent = t.noMatches;
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'btn-text';
    clear.textContent = t.clearSearch;
    clear.addEventListener('click', () => {
        const searchBar = document.getElementById('searchBar');
        searchBar.value = '';
        appState.searchTerm = '';
        renderNamesGrid();
        searchBar.focus();
    });
    region.replaceChildren(message, clear);
}

function createNameCard(name) {
    const t = translations[appState.currentLang];

    const card = document.createElement('article');
    card.className = 'name-card';
    card.dataset.number = String(name.number);

    const number = document.createElement('span');
    number.className = 'name-number';
    number.textContent = name.number;

    const mark = document.createElement('span');
    mark.className = 'learned-mark';
    mark.append(icon('check'), visuallyHidden(t.learnedMark));

    const arabic = document.createElement('div');
    arabic.className = 'name-arabic arabic-text';
    arabic.textContent = name.arabic;
    arabic.setAttribute('lang', 'ar');
    arabic.setAttribute('dir', 'rtl');

    const trans = document.createElement('div');
    trans.className = 'name-transliteration';
    trans.textContent = name.transliteration;
    trans.setAttribute('dir', 'ltr');

    const meaning = document.createElement('div');
    meaning.className = 'name-meaning';
    meaning.textContent = name.meaning[appState.currentLang];

    const studyBtn = document.createElement('button');
    studyBtn.type = 'button';
    studyBtn.className = 'btn-action btn-study';
    studyBtn.dataset.index = String(name.number - 1);
    studyBtn.textContent = t.studyButton;

    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = 'btn-action btn-favorite';
    favBtn.dataset.number = String(name.number);
    favBtn.appendChild(icon('star'));

    card.append(number, mark, favBtn, arabic, trans, meaning, studyBtn);
    updateCardState(card);
    return card;
}

function updateCardState(card) {
    const number = Number(card.dataset.number);
    const isFavorite = favoritesSet.has(number);
    const isLearned = learnedSet.has(number);

    card.querySelector('.learned-mark').hidden = !isLearned;

    const favBtn = card.querySelector('.btn-favorite');
    favBtn.setAttribute('aria-pressed', String(isFavorite));
    favBtn.setAttribute('aria-label', translations[appState.currentLang].favoriteName
        .replace('{name}', labelName(namesByNumber.get(number))));
}

/* ============================================================
   study view
   ============================================================ */

function studyName(index) {
    location.hash = `study/${index + 1}`;
}

/* replaces the address, so Back leaves Study in one step however far you went */
function showName(index) {
    appState.currentStudyIndex = index;
    history.replaceState(null, '', `#study/${index + 1}`);
    renderStudyView();
}

function renderStudyView() {
    const name = namesData[appState.currentStudyIndex];
    const isFavorite = favoritesSet.has(name.number);

    document.getElementById('studyNumber').textContent = `${name.number} / ${namesData.length}`;
    document.getElementById('studyArabic').textContent = name.arabic;
    document.getElementById('studyTransliteration').textContent = name.transliteration;
    document.getElementById('studyMeaning').textContent = name.meaning[appState.currentLang];
    document.getElementById('studyReflection').textContent = name.reflection[appState.currentLang];

    const favoriteBtn = document.getElementById('studyFavorite');
    favoriteBtn.setAttribute('aria-pressed', String(isFavorite));
    favoriteBtn.setAttribute('aria-label', translations[appState.currentLang].favoriteName
        .replace('{name}', labelName(name)));
    document.getElementById('studyLearned').checked = learnedSet.has(name.number);

    document.getElementById('prevName').disabled = appState.currentStudyIndex === 0;
    document.getElementById('nextName').disabled
        = appState.currentStudyIndex === namesData.length - 1;
}

function setLearned(nameNumber, isLearned) {
    const learned = appState.progress.learned.filter(n => n !== nameNumber);
    if (isLearned) learned.push(nameNumber);
    appState.progress.learned = learned;
    rebuildLookupSets();
    saveProgress();
    document.querySelectorAll(`.name-card[data-number="${nameNumber}"]`)
        .forEach(updateCardState);
}

/* ============================================================
   quiz
   ============================================================ */

const QUIZ_LENGTH = 10;

/* check-names.mjs keeps the meanings apart, and this keeps a question fair if
   two of them ever match in one language */
function meaningsClash(a, b) {
    return ['en', 'ar', 'fr'].some(lang => a.meaning[lang] === b.meaning[lang]);
}

function buildQuestion(name) {
    const picks = [name];
    while (picks.length < 4) {
        const candidate = namesData[Math.floor(Math.random() * namesData.length)];
        if (!picks.some(pick => pick === candidate || meaningsClash(pick, candidate))) {
            picks.push(candidate);
        }
    }
    return { number: name.number, options: shuffleArray(picks.map(pick => pick.number)) };
}

function startQuiz() {
    const names = shuffleArray([...namesData]).slice(0, QUIZ_LENGTH);
    appState.quiz = {
        questions: names.map(buildQuestion),
        index: 0,
        score: 0,
        selected: null,
        finished: false
    };
}

function renderQuiz() {
    if (!appState.quiz) startQuiz();
    const quiz = appState.quiz;
    const t = translations[appState.currentLang];

    document.getElementById('quizPlay').hidden = quiz.finished;
    document.getElementById('quizResults').hidden = !quiz.finished;
    if (quiz.finished) {
        renderQuizResults();
        return;
    }

    const question = quiz.questions[quiz.index];
    const name = namesByNumber.get(question.number);
    const position = quiz.index + 1;
    const answered = quiz.selected !== null;

    document.getElementById('questionCounter').textContent = t.questionsFormat
        .replace('{current}', position)
        .replace('{total}', quiz.questions.length);
    document.getElementById('quizProgress').style.width =
        `${(position / quiz.questions.length) * 100}%`;
    const bar = document.getElementById('quizProgressBar');
    bar.setAttribute('aria-valuemax', String(quiz.questions.length));
    bar.setAttribute('aria-valuenow', String(position));

    document.getElementById('quizQuestion').textContent = t.whatIsTheMeaning;
    document.getElementById('quizArabic').textContent = name.arabic;
    document.getElementById('quizTransliteration').textContent = name.transliteration;

    const buttons = question.options.map(number => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option';
        btn.dataset.number = String(number);
        btn.textContent = namesByNumber.get(number).meaning[appState.currentLang];
        if (answered) {
            btn.disabled = true;
            if (number === question.number) {
                btn.classList.add('correct');
                btn.appendChild(icon('check'));
            } else if (number === quiz.selected) {
                btn.classList.add('incorrect');
                btn.appendChild(icon('cross'));
            }
        }
        return btn;
    });
    document.getElementById('quizOptions').replaceChildren(...buttons);

    let feedback = '';
    if (answered) {
        feedback = quiz.selected === question.number
            ? t.correctAnswer
            : t.correctAnswerWas.replace('{answer}', name.meaning[appState.currentLang]);
    }
    document.getElementById('quizFeedback').textContent = feedback;
    document.getElementById('nextQuestion').hidden = !answered;
}

function answerQuestion(number) {
    const quiz = appState.quiz;
    if (quiz.selected !== null) return;

    quiz.selected = number;
    appState.progress.totalQuestions++;
    if (number === quiz.questions[quiz.index].number) {
        quiz.score++;
        appState.progress.totalCorrect++;
    }
    saveProgress();
    renderQuiz();
    document.getElementById('nextQuestion').focus();
}

function nextQuestion() {
    const quiz = appState.quiz;
    quiz.index++;
    quiz.selected = null;
    if (quiz.index === quiz.questions.length) {
        quiz.finished = true;
        appState.progress.quizzesTaken++;
        saveProgress();
    }
    renderQuiz();
    document.getElementById(quiz.finished ? 'quizResultsTitle' : 'quizPrompt').focus();
}

function renderQuizResults() {
    const quiz = appState.quiz;
    const t = translations[appState.currentLang];
    const total = quiz.questions.length;
    const percentage = Math.round((quiz.score / total) * 100);

    let message = t.keepPracticing;
    if (percentage === 100) message = t.perfectScore;
    else if (percentage >= 80) message = t.excellentScore;
    else if (percentage >= 60) message = t.goodScore;

    document.getElementById('quizScore').textContent = `${quiz.score}/${total}`;
    document.getElementById('quizPercentage').textContent = `${percentage}%`;
    document.getElementById('quizMessage').textContent = message;
}

/* ============================================================
   progress view
   ============================================================ */

function renderProgress() {
    const t = translations[appState.currentLang];
    const progress = appState.progress;
    const accuracy = progress.totalQuestions > 0
        ? Math.round((progress.totalCorrect / progress.totalQuestions) * 100)
        : 0;

    const stats = [
        [t.learned, `${progress.learned.length}/${namesData.length}`],
        [t.streak, String(progress.dailyStreak)],
        [t.accuracy, `${accuracy}%`],
        [t.quizzesTaken, String(progress.quizzesTaken)]
    ];
    document.getElementById('progressSummary').replaceChildren(...stats.map(([label, value]) => {
        const group = document.createElement('div');
        const term = document.createElement('dt');
        term.textContent = label;
        const figure = document.createElement('dd');
        figure.textContent = value;
        group.append(term, figure);
        return group;
    }));

    renderStarGrid();

    document.getElementById('favoritesHeading').textContent = t.favorites;
    const favorites = progress.favorites.map(n => namesByNumber.get(n)).filter(Boolean);
    const empty = document.getElementById('favoritesEmpty');
    empty.textContent = t.noFavorites;
    empty.hidden = favorites.length > 0;
    document.getElementById('progressGrid').replaceChildren(...favorites.map(createNameCard));
    document.getElementById('clearProgress').textContent = t.clearProgress;
}

function renderStarGrid() {
    const grid = document.getElementById('starGrid');
    const t = translations[appState.currentLang];
    if (!grid.children.length) {
        grid.append(...namesData.map(name => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'star-cell';
            btn.dataset.index = String(name.number - 1);
            btn.appendChild(icon('star'));
            return btn;
        }));
    }
    grid.setAttribute('aria-label', t.allNames);
    for (const btn of grid.children) {
        const name = namesData[Number(btn.dataset.index)];
        const isLearned = learnedSet.has(name.number);
        btn.classList.toggle('is-learned', isLearned);
        btn.setAttribute('aria-label', t.starLabel
            .replace('{number}', name.number)
            .replace('{name}', labelName(name))
            .replace('{state}', isLearned ? t.starLearned : t.starNotLearned));
    }
}

function showStarCaption(cell) {
    const caption = document.getElementById('starCaption');
    if (!cell) {
        caption.replaceChildren();
        return;
    }
    const name = namesData[Number(cell.dataset.index)];
    const arabic = document.createElement('span');
    arabic.className = 'arabic-text';
    arabic.lang = 'ar';
    arabic.dir = 'rtl';
    arabic.textContent = name.arabic;
    const trans = document.createElement('span');
    trans.className = 'star-caption-transliteration';
    trans.dir = 'ltr';
    trans.textContent = name.transliteration;
    caption.replaceChildren(`${name.number}  `, arabic, '  ', trans);
}

/* ============================================================
   daily name
   ============================================================ */

/* counts local calendar days from a fixed date, so the cycle runs on across
   the new year and a daylight-saving change never repeats or skips a name */
function dailyNameIndex(date = new Date()) {
    const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
    return day % namesData.length;
}

function renderDailyName() {
    const panel = document.getElementById('dailyName');
    panel.hidden = readStorage(STORAGE_KEYS.dailyDismissed) === new Date().toDateString();
    if (panel.hidden) return;

    const name = namesData[dailyNameIndex()];
    document.getElementById('dailyArabic').textContent = name.arabic;
    document.getElementById('dailyTransliteration').textContent = name.transliteration;
    document.getElementById('dailyMeaning').textContent = name.meaning[appState.currentLang];
}
