/* =====================================================
   navbar.js - the navbar buttons on About, Region and Blog.
   (Home and Bags run the same buttons from their own scripts.)
     - search icon  -> opens the Bags page with its search box ready
     - heart        -> opens the Bags page with the saved-bags drawer open;
                       the badge shows how many bags are saved
     - EN/FIL/ᜊᜌ᜔   -> remembered for every page; translates the whole page
                       (i18n.js has the Filipino, baybayin.js the script)
     - mail icon    -> scrolls to the Contact Us form in the footer
   ===================================================== */
(function () {
    'use strict';

    const NAV_TEXT = {
        en: {
            navHome: 'HOME', navAbout: 'ABOUT', navBags: 'BAGS', navRegion: 'REGION', navBlog: 'BLOG',
            navSearchAria: 'Search bags', navSavedAria: 'Open saved bags', navContactAria: 'Contact us'
        },
        fil: {
            navHome: 'TAHANAN', navAbout: 'TUNGKOL', navBags: 'MGA BAG', navRegion: 'REHIYON', navBlog: 'BLOG',
            navSearchAria: 'Maghanap ng bag', navSavedAria: 'Buksan ang mga naka-save', navContactAria: 'Makipag-ugnayan'
        }
    };

    function load(key, fallback) {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            return value === null ? fallback : value;
        } catch (e) { return fallback; }
    }

    // Saved bags badge (bag.js keeps the list under this key)
    const badge = document.getElementById('savedBadge');
    if (badge) {
        const saved = load('habinatin-saved', []);
        const count = Array.isArray(saved) ? saved.length : 0;
        badge.textContent = count;
        badge.hidden = count === 0;
    }

    // Search and saved open the Bags page
    const searchBtn = document.getElementById('navSearch');
    if (searchBtn) searchBtn.addEventListener('click', function () { location.href = 'bag.html#search'; });
    const savedBtn = document.getElementById('navSaved');
    if (savedBtn) savedBtn.addEventListener('click', function () { location.href = 'bag.html#saved'; });

    // Language
    const buttons = document.querySelectorAll('.lang-toggle button');
    function applyLanguage(lang) {
        const textLang = lang === 'en' ? 'en' : 'fil';
        const text = NAV_TEXT[textLang];
        if (window.HabiBaybayin) window.HabiBaybayin.set(false);
        document.querySelectorAll('.navbar [data-i18n]').forEach(function (node) {
            if (text[node.dataset.i18n]) node.textContent = text[node.dataset.i18n];
        });
        document.querySelectorAll('.navbar [data-i18n-aria]').forEach(function (node) {
            if (text[node.dataset.i18nAria]) node.setAttribute('aria-label', text[node.dataset.i18nAria]);
        });
        buttons.forEach(function (button) {
            button.setAttribute('aria-pressed', button.dataset.lang === lang ? 'true' : 'false');
        });
        if (window.applyFooterLanguage) window.applyFooterLanguage(textLang);
        // The rest of the page: Filipino from i18n.js, then Baybayin script if picked
        if (window.HabiI18n) window.HabiI18n.set(textLang);
        if (window.HabiBaybayin) window.HabiBaybayin.set(lang === 'bay');
    }
    buttons.forEach(function (button) {
        button.addEventListener('click', function () {
            try { localStorage.setItem('habinatin-lang', JSON.stringify(button.dataset.lang)); } catch (e) {}
            applyLanguage(button.dataset.lang);
        });
    });
    const savedLang = load('habinatin-lang', 'en');
    applyLanguage(['en', 'fil', 'bay'].indexOf(savedLang) >= 0 ? savedLang : 'en');

    // Mail icon: the link scrolls to the footer; put the cursor in the email box
    const contactLink = document.getElementById('navContact');
    const email = document.getElementById('contactEmail');
    if (contactLink && email) {
        contactLink.addEventListener('click', function () {
            setTimeout(function () { email.focus({ preventScroll: true }); }, 400);
        });
    }
})();
