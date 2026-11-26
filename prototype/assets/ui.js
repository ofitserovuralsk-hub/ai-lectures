// Общее поведение прототипа: язык (тот же ключ portal_lang, что и на сайте), тема, каталог.
(function () {
    const store = {
        get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
        set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* приватный режим */ } }
    };

    function syncLangButtons(lang) {
        document.querySelectorAll('[data-set-lang]').forEach(b =>
            b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
    }

    function setLang(lang) {
        // На страницах лекций подключён main.js: язык меняем через него,
        // чтобы сработало событие languageChanged (подписи диаграмм и заголовок вкладки)
        if (typeof window.setLanguage === 'function') {
            window.setLanguage(lang);
        } else {
            document.body.dataset.lang = lang;
            document.documentElement.lang = lang;
            store.set('portal_lang', lang);
        }
        syncLangButtons(lang);
        document.querySelectorAll('[data-ph-kk]').forEach(el => {
            el.placeholder = el.getAttribute('data-ph-' + lang);
            el.setAttribute('aria-label', el.placeholder);
        });
    }

    function setTheme(theme) {
        document.documentElement.dataset.theme = theme;
        store.set('portal_theme', theme);
        const btn = document.getElementById('themeBtn');
        if (btn) btn.setAttribute('aria-pressed', String(theme === 'dark'));
    }

    function initCatalog() {
        const grid = document.getElementById('catalog');
        if (!grid) return;
        const search = document.getElementById('search');
        const empty = document.getElementById('empty');
        let tag = 'all';

        function apply() {
            const q = search.value.trim().toLowerCase();
            let shown = 0;
            grid.querySelectorAll('[data-tags]').forEach(card => {
                const tags = card.dataset.tags.toLowerCase();
                const text = (card.dataset.title + ' ' + tags + ' ' + card.textContent).toLowerCase();
                const ok = (tag === 'all' || tags.includes(tag)) && (!q || text.includes(q));
                card.hidden = !ok;
                if (ok) shown++;
            });
            empty.hidden = shown > 0;
        }

        document.querySelectorAll('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
            tag = btn.dataset.filter;
            document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
            apply();
        }));
        search.addEventListener('input', apply);
    }

    document.addEventListener('DOMContentLoaded', () => {
        setLang(store.get('portal_lang') === 'ru' ? 'ru' : 'kk');
        setTheme(store.get('portal_theme') === 'dark' ? 'dark' : 'light');
        document.querySelectorAll('[data-set-lang]').forEach(b =>
            b.addEventListener('click', () => setLang(b.dataset.setLang)));
        const themeBtn = document.getElementById('themeBtn');
        if (themeBtn) themeBtn.addEventListener('click', () =>
            setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
        initCatalog();

        // Лучшие результаты тренажёров на карточках главной
        document.querySelectorAll('[data-best]').forEach(el => {
            const score = parseInt(store.get(el.dataset.best), 10);
            if (isNaN(score)) return;
            el.hidden = false;
            el.querySelector('b').textContent = score + '%';
        });
    });
})();
