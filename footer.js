/* =====================================================
   footer.js - behavior for the site footer on Home, About, Region and Blog
   (the Bags page does the same thing inside bag.js).
   - Checks the email in the Contact Us form and shows a message under it.
   - Can show the footer in Filipino: pages with EN/FIL buttons call
     window.applyFooterLanguage('fil' or 'en').
   ===================================================== */
(function () {
    const FOOTER_TEXT = {
        en: {
            footerTag: 'Handwoven stories from ten Philippine regions.',
            contactTitle: 'CONTACT US',
            emailLabel: 'Your email',
            emailPlaceholder: 'Your email',
            sendBtn: 'SEND',
            contactHint: 'Ask about a bag or a weaver.',
            contactError: 'Enter a valid email address.',
            contactOk: function (email) { return 'Thank you! We will write to ' + email + '.'; }
        },
        fil: {
            footerTag: 'Mga habing kuwento mula sa sampung rehiyon ng Pilipinas.',
            contactTitle: 'MAKIPAG-UGNAYAN',
            emailLabel: 'Iyong email',
            emailPlaceholder: 'Iyong email',
            sendBtn: 'IPADALA',
            contactHint: 'Magtanong tungkol sa bag o sa manghahabi.',
            contactError: 'Maglagay ng wastong email address.',
            contactOk: function (email) { return 'Salamat! Susulatan namin ang ' + email + '.'; }
        }
    };

    const form = document.getElementById('contact');
    const email = document.getElementById('contactEmail');
    const msg = document.getElementById('contactMsg');
    if (!form) { return; }

    // English unless the page has an EN/FIL toggle: that page calls applyFooterLanguage()
    // with the saved language, so the footer always matches the rest of the page.
    let lang = 'en';

    // Put the footer text in the chosen language (other pages call this when EN/FIL is clicked)
    function applyFooterLanguage(newLang) {
        lang = newLang === 'fil' ? 'fil' : 'en';
        const text = FOOTER_TEXT[lang];
        document.querySelectorAll('.site-footer [data-footer-i18n]').forEach(function (node) {
            node.textContent = text[node.dataset.footerI18n];
        });
        email.placeholder = text.emailPlaceholder;
        // the message goes back to its hint unless it is showing a result
        if (!msg.classList.contains('ok') && !msg.classList.contains('error')) {
            msg.textContent = text.contactHint;
        }
    }
    window.applyFooterLanguage = applyFooterLanguage;

    // Contact form: front-end only, nothing is sent to a server yet
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const value = email.value.trim();
        msg.classList.remove('ok', 'error');
        email.classList.remove('invalid');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            msg.textContent = FOOTER_TEXT[lang].contactError;
            msg.classList.add('error');
            email.classList.add('invalid');
            email.focus();
            return;
        }
        msg.textContent = FOOTER_TEXT[lang].contactOk(value);
        msg.classList.add('ok');
        email.value = '';
    });
    email.addEventListener('input', function () { email.classList.remove('invalid'); });

    applyFooterLanguage(lang);
})();
