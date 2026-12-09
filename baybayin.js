/* =====================================================
   BAYBAYIN: writes the page's Filipino text in Baybayin script.
   Used by the language buttons on index.html and bag.html:
     HabiBaybayin.set(true)   turn Baybayin on  (page shows the FIL text first)
     HabiBaybayin.set(false)  back to normal letters
     HabiBaybayin.convert("Habi natin")  ->  "ᜑᜊᜒ ᜈᜆᜒᜈ᜔"
   How the conversion works (modern Baybayin with the krus-kudlit):
     - each consonant + "a" is one letter (ba, ka, da ... "ng" is one letter too)
     - "e/i" adds a dot above (ᜒ), "o/u" a dot below (ᜓ)
     - a consonant with no vowel gets the cross (᜔)
     - a, e/i, o/u on their own use the 3 vowel letters
     - letters Baybayin does not have are swapped for the nearest sound
       (c->k/s, f->p, v->b, z->s, j->dy, q->k, x->ks, r->d, ñ->ny)
   Numbers and the navbar stay as they are.
   ===================================================== */
(function () {
    'use strict';

    const VOWELS = { a: 'ᜀ', e: 'ᜁ', i: 'ᜁ', o: 'ᜂ', u: 'ᜂ' };
    const MARKS = { a: '', e: 'ᜒ', i: 'ᜒ', o: 'ᜓ', u: 'ᜓ' };
    const VIRAMA = '᜔';   // krus-kudlit: consonant with no vowel
    const CONSONANTS = {
        k: 'ᜃ', g: 'ᜄ', ng: 'ᜅ', t: 'ᜆ', d: 'ᜇ', n: 'ᜈ',
        p: 'ᜉ', b: 'ᜊ', m: 'ᜋ', y: 'ᜌ', l: 'ᜎ', w: 'ᜏ',
        s: 'ᜐ', h: 'ᜑ'
    };

    // Spell a word with only the sounds Baybayin has
    function respell(word) {
        return word
            .normalize('NFD').replace(/ñ/g, 'ny').replace(/[̀-ͯ]/g, '')
            .replace(/ch/g, 'ts').replace(/ph/g, 'p').replace(/th/g, 't').replace(/sh/g, 'sy')
            .replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k')
            .replace(/qu/g, 'k').replace(/q/g, 'k')
            .replace(/x/g, 'ks').replace(/f/g, 'p').replace(/v/g, 'b')
            .replace(/z/g, 's').replace(/j/g, 'dy').replace(/r/g, 'd')
            .replace(/([a-z])\1/g, '$1');   // double letters are written once
    }

    // Common short words with a traditional spelling
    const SPECIAL = { mga: 'ᜋᜅ', ng: 'ᜈᜅ' };

    function convertWord(raw) {
        const word = respell(raw.toLowerCase());
        if (SPECIAL[word]) return SPECIAL[word];
        let out = '';
        let i = 0;
        while (i < word.length) {
            const ch = word[i];
            if (VOWELS[ch]) { out += VOWELS[ch]; i += 1; continue; }
            const base = word.startsWith('ng', i) ? 'ng' : ch;
            const glyph = CONSONANTS[base];
            if (!glyph) { out += ch; i += 1; continue; }
            i += base.length;
            const next = word[i];
            if (next && VOWELS[next]) { out += glyph + MARKS[next]; i += 1; }
            else { out += glyph + VIRAMA; }
        }
        return out;
    }

    // Convert a whole sentence: words change, numbers and symbols stay.
    // Commas become a single bar (᜵), sentence ends a double bar (᜶).
    function convert(text) {
        return text
            .replace(/[A-Za-zÀ-ÿñÑ]+(?:[’'][A-Za-z]+)?/g, function (w) { return convertWord(w.replace(/[’']/g, '')); })
            .replace(/[.!?](?=\s|$)/g, '᜶')
            .replace(/[,;:](?=\s|$)/g, '᜵');
    }

    /* ---------- Show Baybayin letters in the site's own fonts ----------
       Inter and Fraunces have no Baybayin letters, so these extra font faces
       borrow them from Noto Sans Tagalog for just the Baybayin code range. */
    const TAGALOG_FONT = 'url(https://fonts.gstatic.com/s/notosanstagalog/v23/J7aFnoNzCnFcV9ZI-sUYuvote1R0wzExCcn3ew.woff2) format("woff2")';
    // Each face uses the same weight range as the site's own font file
    // (a different range makes the browser skip the real font for normal letters).
    // The faces are only added while Baybayin is on.
    const WEIGHTS = { Inter: '400 700', Fraunces: '400 900', Archivo: '400 800' };
    const style = document.createElement('style');
    style.textContent = Object.keys(WEIGHTS).map(function (family) {
        return '@font-face{font-family:"' + family + '";src:' + TAGALOG_FONT +
            ';font-weight:' + WEIGHTS[family] + ';font-display:swap;unicode-range:U+1700-171F,U+1735-1736;}';
    }).join('') +
        'html.baybayin body{letter-spacing:normal}';
    function useTagalogFont(on) {
        if (on && !style.isConnected) document.head.appendChild(style);
        if (!on && style.isConnected) style.remove();
    }

    /* ---------- Convert the page ---------- */
    // Parts of the page left alone: the navbar (with the language buttons), code, and form fields
    const SKIP = 'nav, .navbar, .header-tools, .lang-toggle, script, style, noscript, textarea, [data-no-baybayin]';
    const original = new WeakMap();      // text node -> its normal letters
    const originalPlaceholder = new WeakMap();
    let on = false;
    let busy = false;

    function skip(node) {
        const parent = node.nodeType === 1 ? node : node.parentElement;
        return !parent || parent.closest(SKIP);
    }

    function convertNode(node) {
        if (skip(node)) return;
        // turn English into Filipino first (i18n.js), then into Baybayin
        if (window.HabiI18n) window.HabiI18n.translateNode(node);
        const text = node.nodeValue;
        if (!/[A-Za-z]/.test(text)) return;   // already Baybayin, or only numbers
        original.set(node, text);
        node.nodeValue = convert(text);
    }

    function convertTree(root) {
        if (root.nodeType === 3) { convertNode(root); return; }
        if (root.nodeType !== 1 || skip(root)) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(convertNode);
        root.querySelectorAll('input[placeholder]').forEach(convertPlaceholder);
    }

    function convertPlaceholder(input) {
        if (window.HabiI18n && !skip(input)) window.HabiI18n.translateAttrs(input);
        if (skip(input) || !/[A-Za-z]/.test(input.placeholder || '')) return;
        originalPlaceholder.set(input, input.placeholder);
        input.placeholder = convert(input.placeholder);
    }

    function restoreTree() {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode;
            if (original.has(node)) { node.nodeValue = original.get(node); original.delete(node); }
        }
        document.querySelectorAll('input[placeholder]').forEach(function (input) {
            if (originalPlaceholder.has(input)) {
                input.placeholder = originalPlaceholder.get(input);
                originalPlaceholder.delete(input);
            }
        });
    }

    // Text the page draws later (bag cards, counts, the bag popup) is converted as it appears
    const observer = new MutationObserver(function (changes) {
        if (!on || busy) return;
        busy = true;
        changes.forEach(function (change) {
            if (change.type === 'characterData') convertNode(change.target);
            else if (change.type === 'attributes') convertPlaceholder(change.target);
            else change.addedNodes.forEach(convertTree);
        });
        busy = false;
    });

    // scope: which part of the page to convert (a CSS selector); the whole page if left out
    function set(enabled, scope) {
        on = !!enabled;
        document.documentElement.classList.toggle('baybayin', on);
        useTagalogFont(on);
        observer.disconnect();
        busy = true;
        if (on) {
            const roots = scope ? document.querySelectorAll(scope) : [document.body];
            roots.forEach(function (root) {
                convertTree(root);
                observer.observe(root, {
                    childList: true, subtree: true, characterData: true,
                    attributes: true, attributeFilter: ['placeholder']
                });
            });
        } else {
            restoreTree();
        }
        busy = false;
    }

    window.HabiBaybayin = { set: set, convert: convert };
})();
