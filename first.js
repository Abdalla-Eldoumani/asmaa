// The saved colours and the direction, before anything is drawn. Without this the page flashes white at night
// and turns around in Arabic.
try {
    const root = document.documentElement;
    const theme = localStorage.getItem('asmaaTheme');
    const lang = localStorage.getItem('asmaaLanguage');
    if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
    if (lang === 'ar' || lang === 'fr') root.lang = lang;
    if (lang === 'ar') root.dir = 'rtl';
} catch {
    // localStorage can be off
}
