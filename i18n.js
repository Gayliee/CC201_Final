/* =====================================================
   i18n.js - translates every page when FIL (or Baybayin) is picked.
   How it works:
     - DICT below pairs English text with its Filipino version.
     - Pages can add more pairs with HabiI18n.add({...}) (region.html adds
       its region details, blog-data.js posts are added automatically).
     - HabiI18n.set('fil') swaps every matching piece of text on the page,
       including text the page draws later (new region, blog cards, ...).
       HabiI18n.set('en') puts the English back.
     - Baybayin (baybayin.js) asks this file to translate first, then turns
       the Filipino into Baybayin script.
   The navbar links stay in English on purpose (same on every page).
   ===================================================== */
(function () {
    'use strict';

    const DICT = {
        /* ---------- shared ---------- */
        'Admin': 'Admin',
        'Cotton': 'Bulak', 'Abaca': 'Abaka', 'Rattan': 'Yantok', 'Silk blend': 'Halong seda',
        'Buri': 'Buri', 'Tikog': 'Tikog', 'Piña': 'Piña',

        /* ---------- ABOUT ---------- */
        'ABOUT HABINATIN': 'TUNGKOL SA HABINATIN',
        'HABI + NATIN': 'HABI + NATIN',
        'The name': 'Ang pangalang',
        'comes from the Filipino word': 'ay mula sa salitang Filipino na',
        ', which means “to weave.” Put together, it means “let’s weave,” and that is what we invite everyone to do: weave our shared story.':
            ', na ang ibig sabihin ay “maghabi.” Kapag pinagsama, ang ibig sabihin nito ay “maghabi tayo,” at iyan ang paanyaya namin sa lahat: habihin natin ang ating iisang kuwento.',
        'Preserving Stories Through Every Weave': 'Pag-iingat ng mga Kuwento sa Bawat Habi',
        'Beyond showcasing handwoven bags, HabiNatin aims to give recognition to the Filipino artisans and communities who continue to preserve traditional weaving practices. Each creation reflects the creativity, patience, and dedication of the people behind it, making every bag more than just an ordinary accessory.':
            'Higit pa sa pagpapakita ng mga habing bag, layunin ng HabiNatin na kilalanin ang mga Pilipinong artisano at komunidad na patuloy na nag-iingat sa tradisyonal na paghahabi. Ang bawat likha ay nagpapakita ng pagkamalikhain, tiyaga, at dedikasyon ng mga taong gumawa nito, kaya ang bawat bag ay higit pa sa isang karaniwang aksesorya.',
        'Celebrating the Diversity of Filipino Weaving': 'Ipinagdiriwang ang Pagkakaiba-iba ng Paghahabing Pilipino',
        'The Philippines is home to different weaving traditions, each with its own techniques, materials, patterns, and cultural significance. From the Inabel of Ilocos to the T’nalak of South Cotabato, these crafts represent the rich cultural identity of different Filipino communities. HabiNatin brings these traditions together in one platform to help visitors discover and appreciate their uniqueness.':
            'Tahanan ang Pilipinas ng iba’t ibang tradisyon ng paghahabi, bawat isa ay may sariling paraan, materyales, disenyo, at kahulugang pangkultura. Mula sa Inabel ng Ilocos hanggang sa T’nalak ng South Cotabato, ipinapakita ng mga likhang ito ang mayamang pagkakakilanlan ng iba’t ibang komunidad na Pilipino. Pinagsasama-sama ng HabiNatin ang mga tradisyong ito sa iisang plataporma upang matuklasan at mapahalagahan ng mga bisita ang kanilang pagiging natatangi.',
        'Connecting People to Local Artisans': 'Pag-uugnay sa mga Tao at Lokal na Artisano',
        'We believe that understanding a handmade product means learning about the person and community behind it. Through HabiNatin, visitors can explore different handwoven bags, discover the materials and processes used in creating them, and learn about the artisans who dedicate their skills to keeping these traditions alive.':
            'Naniniwala kami na ang pag-unawa sa isang produktong gawa-kamay ay pagkilala rin sa tao at komunidad na gumawa nito. Sa HabiNatin, matutuklasan ng mga bisita ang iba’t ibang habing bag, ang mga materyales at prosesong ginamit sa paggawa nito, at ang mga artisanong nag-aalay ng kanilang husay upang manatiling buhay ang mga tradisyong ito.',
        'Supporting Filipino Craftsmanship': 'Pagsuporta sa Husay ng mga Pilipino',
        'HabiNatin encourages people to appreciate and support locally made products. By giving traditional handwoven bags an online platform, we hope to increase their visibility and introduce Filipino craftsmanship to a wider audience, including local buyers, tourists, and younger generations.':
            'Hinihikayat ng HabiNatin ang lahat na pahalagahan at suportahan ang mga produktong lokal. Sa pagbibigay ng online na plataporma sa mga tradisyonal na habing bag, umaasa kaming mas makikilala ang mga ito at maipapakilala ang husay ng mga Pilipino sa mas maraming tao, kabilang ang mga lokal na mamimili, turista, at kabataan.',
        'More Than Just a Bag': 'Higit Pa sa Isang Bag',
        'Every thread carries a piece of history, and every pattern tells a story. HabiNatin believes that Filipino weaving should not only be admired for its beauty but also valued for the culture, knowledge, and traditions it represents.':
            'Bawat hibla ay may dalang bahagi ng kasaysayan, at bawat disenyo ay may kuwento. Naniniwala ang HabiNatin na ang paghahabing Pilipino ay hindi lamang dapat hangaan dahil sa ganda nito kundi pahalagahan din dahil sa kultura, kaalaman, at tradisyong kinakatawan nito.',
        'HabiNatin — Our Weave, Our Story.': 'HabiNatin — Ating Habi, Ating Kuwento.',
        'History of Filipino Weaving': 'Kasaysayan ng Paghahabing Pilipino',
        'Before 1521': 'Bago ang 1521',
        'Pre-colonial': 'Bago ang Kolonyalismo',
        'Early Filipinos wove bags and baskets from rattan, bamboo, pandan, and buri palm for carrying and storing food and goods.':
            'Naghabi ang mga sinaunang Pilipino ng mga bag at basket mula sa yantok, kawayan, pandan, at buri para sa pagdadala at pag-iimbak ng pagkain at kalakal.',
        '1521–1600s': '1521–1600s',
        'Spanish Contact': 'Pagdating ng mga Espanyol',
        'Weaving continued in communities across the islands, and woven goods became part of local trade and daily life.':
            'Nagpatuloy ang paghahabi sa mga komunidad sa buong kapuluan, at naging bahagi ng lokal na kalakalan at pang-araw-araw na buhay ang mga habing produkto.',
        'The Abaca Trade': 'Ang Kalakalan ng Abaka',
        'The growing abaca (Manila hemp) and fiber trade increased the demand for woven products.':
            'Ang lumalagong kalakalan ng abaka (Manila hemp) at iba pang hibla ay nagpataas sa pangangailangan sa mga habing produkto.',
        'St. Louis World’s Fair': 'St. Louis World’s Fair',
        'Filipino handicrafts, including woven goods, were showcased at the St. Louis World’s Fair, introducing them to international audiences.':
            'Itinampok sa St. Louis World’s Fair ang mga gawang-kamay na Pilipino, kabilang ang mga habing produkto, at naipakilala ang mga ito sa buong mundo.',
        'Export Boom': 'Paglago ng Pagluluwas',
        'The handicraft export industry boomed, and rattan, buri, and pandan bags became popular abroad.':
            'Umunlad ang industriya ng pagluluwas ng mga gawang-kamay, at sumikat sa ibang bansa ang mga bag na yantok, buri, at pandan.',
        'GAMABA Award': 'Gawad GAMABA',
        'The GAMABA (National Living Treasures) award was established to honor master artisans, including traditional weavers.':
            'Itinatag ang gawad GAMABA (Gawad sa Manlilikha ng Bayan) upang parangalan ang mga dalubhasang artisano, kabilang ang mga tradisyonal na manghahabi.',
        '2010s–Today': '2010s–Ngayon',
        'Sustainable Revival': 'Muling Pagsigla sa Paraang Sustenable',
        'Designers and eco-friendly brands revived woven bags such as the bayong as sustainable, stylish fashion.':
            'Muling binuhay ng mga designer at eco-friendly na brand ang mga habing bag tulad ng bayong bilang sustenable at makabagong moda.',
        'About HabiNatin': 'Tungkol sa HabiNatin',
        'preserving stories': 'pag-iingat ng mga kuwento',
        'Woman holding a woven bag among woven baskets': 'Babaeng may hawak na habing bag sa gitna ng mga habing basket',
        'Woman holding patterned woven bags': 'Babaeng may hawak na mga habing bag na may disenyo',
        'Woman weaving patterned fabric on a loom': 'Babaeng naghahabi ng telang may disenyo sa habihan',
        'Woven basket bag filled with vegetables': 'Habing basket na puno ng gulay',
        'Old brown woven basket bag in an oval gold frame': 'Lumang kayumangging habing basket sa hugis-itlog na gintong frame',
        'Black-and-white photo of a weaver working at a backstrap loom': 'Itim-at-puting larawan ng manghahabing gumagamit ng backstrap loom',
        'Beaded bag with a striped woven body in a gold frame': 'Bag na may butil at habing guhit sa gintong frame',
        'Black-and-white photo of a woman sewing at a treadle machine': 'Itim-at-puting larawan ng babaeng nananahi sa makinang de-padyak',
        'Market display of colorful woven bags and baskets': 'Makukulay na habing bag at basket na nakadispley sa palengke',
        'Elder weaver in traditional patterned clothing working on a woven textile': 'Matandang manghahabi na nakasuot ng tradisyonal na damit habang naghahabi ng tela',
        'Smiling artisan holding a pink woven bag with floral details': 'Nakangiting artisanong may hawak na rosas na habing bag na may disenyong bulaklak',

        /* ---------- REGION (region details are added by region.html) ---------- */
        'THE 10 WEAVING REGIONS': 'ANG 10 REHIYON NG PAGHAHABI',
        'Every region weaves differently. Choose a region to see its techniques, materials, process and the culture behind its bags.':
            'Iba-iba ang paghahabi sa bawat rehiyon. Pumili ng rehiyon upang makita ang paraan, materyales, proseso at kulturang nasa likod ng mga bag nito.',
        'TECHNIQUE': 'PARAAN',
        'MATERIALS': 'MATERYALES',
        'LOCATION': 'LOKASYON',
        'CULTURE AND TRADITION': 'KULTURA AT TRADISYON',
        'How it\'s made': 'Paano ito ginagawa',
        'Gathering materials': 'Pangangalap ng materyales',
        'Preparing and dyeing': 'Paghahanda at pagtitina',
        'Weaving on the loom': 'Paghahabi sa habihan',
        'Finishing the bag': 'Pagtatapos ng bag',
        'Photo and video gallery': 'Galeriya ng larawan at bidyo',
        'Photo coming soon': 'Paparating pa ang larawan',
        'Inabel': 'Inabel',
        'Igorot weaving': 'Habing Igorot',
        'Abaca weaving': 'Paghahabi ng abaka',
        'Saguran (raffia weaving)': 'Saguran (paghahabi ng raffia)',
        'Piña handloom weaving': 'Paghahabi ng piña sa habihan',
        'Tennun (Yakan weaving)': 'Tennun (habing Yakan)',

        /* ---------- BLOG (stories are added from blog-data.js) ---------- */
        'BLOG': 'BLOG',
        'Real news about handwoven bags, Philippine weaving, and the makers who keep these traditions alive. Every story links to the original report.':
            'Totoong balita tungkol sa mga habing bag, paghahabing Pilipino, at mga manlilikhang nagpapanatiling buhay sa mga tradisyong ito. Bawat kuwento ay may link sa orihinal na ulat.',
        'All': 'Lahat', 'Bags': 'Mga bag', 'Weaving': 'Paghahabi', 'Textiles': 'Tela', 'Maker Notes': 'Tungkol sa Manlilikha',
        'weaving': 'paghahabi', 'textiles': 'tela',
        'Search bags, weaving, textiles, and makers': 'Maghanap ng bag, habi, tela, at manlilikha',
        'The carry edit': 'Mga bag na pwedeng dalhin',
        'Handwoven bags from the HabiNatin catalog. Choose a piece you would carry, then meet the craft behind it.':
            'Mga habing bag mula sa katalogo ng HabiNatin. Pumili ng bag na gusto mong dalhin, at kilalanin ang sining sa likod nito.',
        'Woven bags in the news': 'Mga habing bag sa balita',
        'Follow the thread.': 'Sundan ang hibla.',
        'Slide through the latest stories on bayong, buri and woven bags, from local makers to the fashion runways.':
            'Silipin ang pinakabagong balita tungkol sa bayong, buri at mga habing bag, mula sa mga lokal na manlilikha hanggang sa mga fashion runway.',
        '← Swipe or scroll →': '← I-swipe o i-scroll →',
        'The craft journal': 'Talaan ng sining',
        'Bag news, weaving stories, textile updates, and maker profiles.': 'Balita sa bag, kuwento ng paghahabi, balita sa tela, at kuwento ng mga manlilikha.',
        'Load more stories': 'Magpakita pa ng kuwento',
        'Good reporting matters': 'Mahalaga ang tapat na pag-uulat',
        'Where these stories come from': 'Saan galing ang mga kuwentong ito',
        'Every story above is from a Philippine newsroom or cultural organization. Photos belong to the outlets credited under them.':
            'Ang bawat kuwento sa itaas ay mula sa isang Pilipinong pahayagan o samahang pangkultura. Ang mga larawan ay pag-aari ng mga outlet na nakasaad sa ilalim nito.',
        'LIFESTYLE': 'PAMUMUHAY', 'NEWS': 'BALITA', 'BUSINESS & LIFESTYLE': 'NEGOSYO AT PAMUMUHAY',
        'NEWSWIRE': 'BALITA', 'LIVING HERITAGE': 'BUHAY NA PAMANA',
        // blog story labels
        'Celebrity style': 'Estilo ng artista', 'Bag trends': 'Uso sa bag', 'Collaboration': 'Kolaborasyon',
        'Maker story': 'Kuwento ng manlilikha', 'Runway': 'Runway', 'Weaver story': 'Kuwento ng manghahabi',
        'Festival': 'Pista', 'Innovation': 'Inobasyon', 'Market fair': 'Perya ng pamilihan', 'Heritage': 'Pamana',
        'Story': 'Kuwento'
    };

    const MONTHS = { Jan: 'Ene', Feb: 'Peb', Mar: 'Mar', Apr: 'Abr', May: 'May', Jun: 'Hun',
                     Jul: 'Hul', Aug: 'Ago', Sep: 'Set', Oct: 'Okt', Nov: 'Nob', Dec: 'Dis' };

    // Patterns for text that has a name or number inside it
    const RULES = [
        [/^Photo: (.+)$/, function (m) { return 'Larawan: ' + m[1]; }],
        [/^Read the story on (.+?) ↗$/, function (m) { return 'Basahin ang balita sa ' + m[1] + ' ↗'; }],
        [/^STEP (\d+)$/, function (m) { return 'HAKBANG ' + m[1]; }],
        [/^REGION (\d+) OF (\d+)$/, function (m) { return 'REHIYON ' + m[1] + ' SA ' + m[2]; }],
        [/^SHOP BAGS FROM (.+)$/, function (m) { return 'MAMILI NG BAG MULA SA ' + m[1]; }],
        [/^Map of the Philippines with (.+) pinned$/, function (m) { return 'Mapa ng Pilipinas na nakamarka ang ' + m[1]; }],
        [/^Save (.+)$/, function (m) { return 'I-save ang ' + m[1]; }],
        [/^Inscribed (\d{4})$/, function (m) { return 'Naitala noong ' + m[1]; }],
        [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4})$/, function (m) { return MONTHS[m[1]] + ' ' + m[2] + ', ' + m[3]; }],
        [/^hinabi sa kamay (.+)$/, function (m) { const x = lookup(m[1]); return x ? 'hinabi sa kamay na ' + x.toLowerCase() : null; }],
        [/^(.+) ↗$/, function (m) { const x = lookup(m[1]); return x ? x + ' ↗' : null; }]
    ];

    let dict = {}, lower = {};
    function add(pairs) {
        Object.keys(pairs).forEach(function (en) {
            const fil = pairs[en];
            if (!en || !fil) return;
            const key = en.replace(/\s+/g, ' ').trim();
            dict[key] = fil;
            lower[key.toLowerCase()] = fil;
        });
    }
    add(DICT);

    // one piece of text -> Filipino (or null when there is no translation)
    function lookup(text) {
        if (dict[text] !== undefined) return dict[text];
        const low = lower[text.toLowerCase()];
        if (low === undefined) return null;
        if (text === text.toUpperCase()) return low.toUpperCase();
        return text[0] === text[0].toUpperCase() ? low[0].toUpperCase() + low.slice(1) : low;
    }
    function translate(text) {
        const direct = lookup(text);
        if (direct !== null) return direct;
        for (let i = 0; i < RULES.length; i++) {
            const m = text.match(RULES[i][0]);
            if (m) { const out = RULES[i][1](m); if (out) return out; }
        }
        // "Bag trends · Radar", "Ilocos Norte — Inabel": translate each part
        const sep = text.indexOf(' · ') > 0 ? ' · ' : (text.indexOf(' — ') > 0 ? ' — ' : null);
        if (sep) {
            let changed = false;
            const parts = text.split(sep).map(function (part) {
                const out = translate(part);
                if (out !== null) { changed = true; return out; }
                return part;
            });
            if (changed) return parts.join(sep);
        }
        return null;
    }

    // Blog posts carry their own Filipino (blog-data.js / admin)
    let postsAdded = false;
    function addPosts() {
        if (postsAdded || !window.HabiPosts) return;
        postsAdded = true;
        const pairs = {};
        window.HabiPosts.all().forEach(function (p) {
            if (p.titleFil) pairs[p.title] = p.titleFil;
            if (p.textFil) pairs[p.text] = p.textFil;
            if (p.tagFil) pairs[p.tag] = p.tagFil;
        });
        add(pairs);
    }

    /* ---------- swapping text on the page ---------- */
    const SKIP = 'script, style, noscript, textarea, nav, .navbar, .lang-toggle, [data-no-translate]';
    const ATTRS = ['placeholder', 'alt', 'aria-label', 'title'];
    const textRecords = new WeakMap();   // text node -> { orig, applied }
    const attrRecords = new WeakMap();   // element -> { attr: { orig, applied } }
    const touched = new Set();           // elements whose attributes were changed
    let lang = 'en';

    function skip(el) { return !el || !!el.closest(SKIP); }

    function translateNode(node) {
        if (lang === 'en' || node.nodeType !== 3 || skip(node.parentElement)) return;
        const text = node.nodeValue;
        const rec = textRecords.get(node);
        if (rec && text === rec.applied) return;
        const clean = text.replace(/\s+/g, ' ').trim();
        if (!clean || !/[A-Za-z]/.test(clean)) return;
        const out = translate(clean);
        if (out === null || out === clean) return;
        const applied = text.match(/^\s*/)[0] + out + text.match(/\s*$/)[0];
        textRecords.set(node, { orig: text, applied: applied });
        node.nodeValue = applied;
    }
    function translateAttrs(el) {
        if (lang === 'en' || el.nodeType !== 1 || skip(el)) return;
        ATTRS.forEach(function (name) {
            const value = el.getAttribute(name);
            if (!value) return;
            const recs = attrRecords.get(el) || {};
            if (recs[name] && recs[name].applied === value) return;
            const out = translate(value.replace(/\s+/g, ' ').trim());
            if (out === null || out === value) return;
            recs[name] = { orig: value, applied: out };
            attrRecords.set(el, recs);
            touched.add(el);
            el.setAttribute(name, out);
        });
    }
    function translateTree(root) {
        if (root.nodeType === 3) { translateNode(root); return; }
        if (root.nodeType !== 1 || skip(root)) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(translateNode);
        translateAttrs(root);
        root.querySelectorAll('[' + ATTRS.join('],[') + ']').forEach(translateAttrs);
    }
    function restoreAll() {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode, rec = textRecords.get(node);
            if (rec) {
                if (node.nodeValue === rec.applied) node.nodeValue = rec.orig;
                textRecords.delete(node);
            }
        }
        touched.forEach(function (el) {
            const recs = attrRecords.get(el) || {};
            Object.keys(recs).forEach(function (name) {
                if (el.getAttribute(name) === recs[name].applied) el.setAttribute(name, recs[name].orig);
            });
            attrRecords.delete(el);
        });
        touched.clear();
    }

    // Text the page draws later is translated as it appears
    const observer = new MutationObserver(function (changes) {
        if (lang === 'en') return;
        changes.forEach(function (change) {
            if (change.type === 'characterData') translateNode(change.target);
            else if (change.type === 'attributes') translateAttrs(change.target);
            else change.addedNodes.forEach(translateTree);
        });
    });

    function set(newLang) {
        const next = newLang === 'en' ? 'en' : 'fil';
        observer.disconnect();
        if (next === 'en') { lang = 'en'; restoreAll(); return; }
        addPosts();
        lang = 'fil';
        translateTree(document.body);
        observer.observe(document.body, {
            childList: true, subtree: true, characterData: true,
            attributes: true, attributeFilter: ATTRS
        });
    }

    window.HabiI18n = {
        add: add,
        set: set,
        translate: function (text) { return translate(String(text)) || text; },
        translateNode: translateNode,     // used by baybayin.js
        translateAttrs: translateAttrs,
        lang: function () { return lang; }
    };
})();
