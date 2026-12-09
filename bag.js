/* =====================================================
   bag.js - all the behavior for the Bags page (bag.html)
   Plain JavaScript, no libraries.

   Sections:
   1. BAG DATA
   2. TRANSLATIONS (English / Filipino)
   3. PAGE STATE + SAVING SMALL SETTINGS
   4. PAGE ELEMENTS
   5. FEATURE: FILTER + SEARCH + SORT
   6. FEATURE: BAG GRID
   7. FEATURE: PAGINATION
   8. FEATURE: SAVED BAGS (hearts + drawer)
   9. FEATURE: LANGUAGE TOGGLE
  10. FEATURE: CONTACT FORM
  11. EVENTS (connects the buttons to the features)
  12. START
   ===================================================== */


/* ============ 1. BAG DATA ============
   The catalog lives in bags-data.js, shared with the homepage and the admin
   dashboard. Only "Published" bags are shown here; Drafts stay hidden. */
const BAGS = window.HabiBags.published();

// Regions for the filter checkboxes (the admin can add more)
const REGIONS = window.HabiBags.regions();

const PER_PAGE = 9;   // bags per page (3 x 3 grid, as in the wireframe)


/* ============ 2. TRANSLATIONS ============
   Text with data-i18n="key" in bag.html is swapped using these.
   Entries that are functions are used for text that includes numbers or names. */
const TEXT = {
    en: {
        navHome: 'HOME', navAbout: 'ABOUT', navBags: 'BAGS', navRegion: 'REGION', navBlog: 'BLOG',
        navSearchAria: 'Search bags', navSavedAria: 'Open saved bags', navContactAria: 'Contact us',
        title: 'BAGS',
        searchPlaceholder: 'Search by bag, region or material', searchBtn: 'SEARCH',
        sortLabel: 'SORT', sortFeatured: 'Featured', sortName: 'Name: A to Z',
        sortLow: 'Price: low to high', sortHigh: 'Price: high to low',
        filterTitle: 'FILTER', regionTitle: 'REGION', materialTitle: 'MATERIAL', allMaterials: 'All materials',
        priceTitle: 'PRICE RANGE (\u20B1)', minPlaceholder: 'Min', maxPlaceholder: 'Max',
        minAria: 'Minimum price', maxAria: 'Maximum price',
        clearFilters: 'CLEAR FILTERS',
        priceSwapped: 'Min was higher than max, so we swapped them.',
        emptyTitle: 'No bags found', emptyText: 'Try a different search, or clear the filters.',
        photoSoon: 'Photo coming soon',
        footerTag: 'Handwoven stories from ten Philippine regions.',
        contactTitle: 'CONTACT US', emailLabel: 'Your email', emailPlaceholder: 'Your email', sendBtn: 'SEND',
        contactHint: 'Ask about a bag or a weaver.',
        contactError: 'Enter a valid email address.',
        contactOk: function (email) { return 'Thank you! We will write to ' + email + '.'; },
        drawerTitle: 'Saved bags', drawerEmpty: 'Tap the heart on a bag to keep it here.',
        drawerClear: 'CLEAR ALL', closeAria: 'Close', remove: 'Remove',
        showing: function (from, to, total) {
            return total === 0 ? '0 bags' : 'Showing ' + from + '\u2013' + to + ' of ' + total + (total === 1 ? ' bag' : ' bags');
        },
        savedCount: function (n) { return n + ' saved'; },
        save: function (name) { return 'Save ' + name; },
        unsave: function (name) { return 'Remove ' + name + ' from saved'; },
        pageLabel: function (n) { return 'Page ' + n; },
        inquireBtn: 'Inquire to buy', shareBtn: 'Share story',
        saveFav: 'Save to favorites', savedFav: 'Saved to favorites',
        wovenBy: 'Woven by', materialLabel: 'Material', techniqueLabel: 'Technique', timeLabel: 'Time to make',
        days: function (n) { return 'About ' + n + ' days'; },
        patternTitle: 'What the pattern means',
        handwoven: 'handwoven',
        shareCopied: 'Link copied. Paste it anywhere to share this bag.',
        shareFailed: 'Copy this link to share: ',
        inquiryTitle: 'Send an inquiry to the weaver',
        fullName: 'Full name', emailField: 'Email', inqType: 'Inquiry type', quantity: 'Quantity', messageField: 'Message',
        typeBuy: 'I want to buy this bag', typeCustom: 'Custom or bulk order',
        typeShipping: 'Shipping question', typeStory: 'Ask about the weaver or the story',
        messagePlaceholder: 'Ask about price, shipping, or the story of this bag',
        sendInquiry: 'Send inquiry',
        inqHint: 'The weaver and admin will reply by email.',
        inqNameError: 'Please enter your name.',
        inqEmailError: 'Enter a valid email address.',
        inqQtyError: 'Quantity must be a whole number from 1 to 99.',
        inqMsgError: 'Please write a short message.',
        inqOk: function (email) { return 'Inquiry sent! The weaver and admin will reply to ' + email + '.'; }
    },
    fil: {
        navHome: 'TAHANAN', navAbout: 'TUNGKOL', navBags: 'MGA BAG', navRegion: 'REHIYON', navBlog: 'BLOG',
        navSearchAria: 'Maghanap ng bag', navSavedAria: 'Buksan ang mga naka-save', navContactAria: 'Makipag-ugnayan',
        title: 'MGA BAG',
        searchPlaceholder: 'Maghanap ng bag, rehiyon o materyal', searchBtn: 'HANAPIN',
        sortLabel: 'AYUSIN', sortFeatured: 'Tampok', sortName: 'Pangalan: A hanggang Z',
        sortLow: 'Presyo: mababa hanggang mataas', sortHigh: 'Presyo: mataas hanggang mababa',
        filterTitle: 'SALAIN', regionTitle: 'REHIYON', materialTitle: 'MATERYAL', allMaterials: 'Lahat ng materyal',
        priceTitle: 'SAKLAW NG PRESYO (\u20B1)', minPlaceholder: 'Min', maxPlaceholder: 'Max',
        minAria: 'Pinakamababang presyo', maxAria: 'Pinakamataas na presyo',
        clearFilters: 'BURAHIN ANG FILTER',
        priceSwapped: 'Mas mataas ang min kaysa sa max, kaya pinagpalit namin.',
        emptyTitle: 'Walang nahanap na bag', emptyText: 'Subukan ang ibang hanap, o burahin ang mga filter.',
        photoSoon: 'Malapit nang magkaroon ng larawan',
        footerTag: 'Mga habing kuwento mula sa sampung rehiyon ng Pilipinas.',
        contactTitle: 'MAKIPAG-UGNAYAN', emailLabel: 'Iyong email', emailPlaceholder: 'Iyong email', sendBtn: 'IPADALA',
        contactHint: 'Magtanong tungkol sa bag o sa manghahabi.',
        contactError: 'Maglagay ng wastong email address.',
        contactOk: function (email) { return 'Salamat! Susulatan namin ang ' + email + '.'; },
        drawerTitle: 'Mga naka-save na bag', drawerEmpty: 'Pindutin ang puso ng bag para ilagay ito rito.',
        drawerClear: 'BURAHIN LAHAT', closeAria: 'Isara', remove: 'Alisin',
        showing: function (from, to, total) {
            return total === 0 ? '0 bag' : 'Ipinapakita ang ' + from + '\u2013' + to + ' sa ' + total + ' bag';
        },
        savedCount: function (n) { return n + ' naka-save'; },
        save: function (name) { return 'I-save ang ' + name; },
        unsave: function (name) { return 'Alisin ang ' + name + ' sa naka-save'; },
        pageLabel: function (n) { return 'Pahina ' + n; },
        inquireBtn: 'Magtanong para bumili', shareBtn: 'Ibahagi ang kuwento',
        saveFav: 'I-save sa paborito', savedFav: 'Naka-save sa paborito',
        wovenBy: 'Hinabi ng', materialLabel: 'Materyal', techniqueLabel: 'Paraan', timeLabel: 'Tagal ng paggawa',
        days: function (n) { return 'Mga ' + n + ' araw'; },
        patternTitle: 'Ang kahulugan ng disenyo',
        handwoven: 'hinabi sa kamay',
        shareCopied: 'Nakopya ang link. I-paste ito kahit saan para ibahagi ang bag.',
        shareFailed: 'Kopyahin ang link na ito para ibahagi: ',
        inquiryTitle: 'Magpadala ng tanong sa manghahabi',
        fullName: 'Buong pangalan', emailField: 'Email', inqType: 'Uri ng tanong', quantity: 'Dami', messageField: 'Mensahe',
        typeBuy: 'Gusto kong bilhin ang bag na ito', typeCustom: 'Pasadya o maramihang order',
        typeShipping: 'Tanong tungkol sa pagpapadala', typeStory: 'Tanong tungkol sa manghahabi o kuwento',
        messagePlaceholder: 'Magtanong tungkol sa presyo, pagpapadala, o kuwento ng bag na ito',
        sendInquiry: 'Ipadala ang tanong',
        inqHint: 'Sasagot ang manghahabi at admin sa pamamagitan ng email.',
        inqNameError: 'Pakilagay ang iyong pangalan.',
        inqEmailError: 'Maglagay ng wastong email address.',
        inqQtyError: 'Ang dami ay dapat buong numero mula 1 hanggang 99.',
        inqMsgError: 'Pakisulat ng maikling mensahe.',
        inqOk: function (email) { return 'Naipadala ang tanong! Sasagot ang manghahabi at admin sa ' + email + '.'; }
    }
};


/* ============ 3. PAGE STATE + SAVING SMALL SETTINGS ============
   "state" holds everything the page needs to remember while you use it. */
const state = {
    search: '',          // text in the search bar
    regions: [],         // checked regions (empty = all regions)
    material: '',        // chosen material ('' = all)
    min: '',             // price range boxes (kept as text so an empty box means "no limit")
    max: '',
    sort: 'featured',
    page: 1,
    lang: 'en',
    saved: []            // ids of bags with a filled heart
};

// localStorage keeps the saved bags and language after you close the page.
// It is wrapped in try/catch because some browsers block it.
function loadSetting(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        return fallback;
    }
}
function storeSetting(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        /* storage not available: the page still works, it just will not remember */
    }
}

// Shortcut: get the translated text for a key in the current language
function t(key) {
    return TEXT[textLang()][key];
}

// Baybayin ('bay') shows the Filipino text, written in Baybayin script by baybayin.js
function textLang() {
    return state.lang === 'en' ? 'en' : 'fil';
}

// Format a price like  ₱1,450
function formatPrice(price) {
    return '\u20B1' + price.toLocaleString('en-PH');
}


/* ============ 4. PAGE ELEMENTS ============ */
const el = {
    searchForm: document.getElementById('searchForm'),
    searchInput: document.getElementById('searchInput'),
    sortSelect: document.getElementById('sortSelect'),
    regionList: document.getElementById('regionList'),
    materialSelect: document.getElementById('materialSelect'),
    minPrice: document.getElementById('minPrice'),
    maxPrice: document.getElementById('maxPrice'),
    priceHint: document.getElementById('priceHint'),
    clearFilters: document.getElementById('clearFilters'),
    resultCount: document.getElementById('resultCount'),
    savedCount: document.getElementById('savedCount'),
    bagList: document.getElementById('bagList'),
    emptyState: document.getElementById('emptyState'),
    emptyClear: document.getElementById('emptyClear'),
    pagination: document.getElementById('pagination'),
    navSearch: document.getElementById('navSearch'),
    navSaved: document.getElementById('navSaved'),
    navContact: document.getElementById('navContact'),
    savedBadge: document.getElementById('savedBadge'),
    langButtons: document.querySelectorAll('.lang-toggle button'),
    overlay: document.getElementById('overlay'),
    drawer: document.getElementById('savedDrawer'),
    drawerList: document.getElementById('drawerList'),
    drawerEmpty: document.getElementById('drawerEmpty'),
    drawerClose: document.getElementById('drawerClose'),
    drawerClearAll: document.getElementById('drawerClearAll'),
    contactForm: document.getElementById('contact'),
    contactEmail: document.getElementById('contactEmail'),
    contactMsg: document.getElementById('contactMsg'),
    filterPanel: document.getElementById('filterPanel'),
    dialog: document.getElementById('bagDialog'),
    dlgClose: document.getElementById('dlgClose'),
    dlgImg: document.getElementById('dlgImg'),
    dlgName: document.getElementById('dlgName'),
    dlgMeta: document.getElementById('dlgMeta'),
    dlgPrice: document.getElementById('dlgPrice'),
    dlgInquire: document.getElementById('dlgInquire'),
    dlgSave: document.getElementById('dlgSave'),
    dlgSaveText: document.getElementById('dlgSaveText'),
    dlgShare: document.getElementById('dlgShare'),
    dlgShareMsg: document.getElementById('dlgShareMsg'),
    dlgWeaver: document.getElementById('dlgWeaver'),
    dlgMaterial: document.getElementById('dlgMaterial'),
    dlgTechnique: document.getElementById('dlgTechnique'),
    dlgTime: document.getElementById('dlgTime'),
    dlgPattern: document.getElementById('dlgPattern'),
    inqForm: document.getElementById('inquiryForm'),
    inqName: document.getElementById('inqName'),
    inqEmail: document.getElementById('inqEmail'),
    inqType: document.getElementById('inqType'),
    inqQty: document.getElementById('inqQty'),
    inqMessage: document.getElementById('inqMessage'),
    inqMsg: document.getElementById('inqMsg')
};

// The small SVG heart used on the bag cards
const HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5c0 6.1-8 11-8 11z"/></svg>';

// Find a bag by its id
function findBag(id) {
    return BAGS.find(function (bag) { return bag.id === id; });
}


/* ============ 5. FEATURE: FILTER + SEARCH + SORT ============ */

// Build the region checkboxes in the sidebar
function buildRegionFilters() {
    el.regionList.innerHTML = '';
    REGIONS.forEach(function (region) {
        const label = document.createElement('label');
        label.className = 'check-item';
        label.innerHTML = '<input type="checkbox" value="' + region + '"><span>' + region + '</span>';
        el.regionList.appendChild(label);
    });
}

// Build the material dropdown from the materials found in the bag data
function buildMaterialOptions() {
    const materials = [];
    BAGS.forEach(function (bag) {
        if (materials.indexOf(bag.material) === -1) { materials.push(bag.material); }
    });
    materials.sort();
    materials.forEach(function (material) {
        const option = document.createElement('option');
        option.value = material;
        option.textContent = material;
        el.materialSelect.appendChild(option);
    });
}

// Returns the bags that match the search + filters, in the chosen order
function getVisibleBags() {
    const words = state.search.trim().toLowerCase();

    // Price range: an empty box means no limit. If min is bigger than max, swap them.
    let min = state.min === '' ? 0 : Number(state.min);
    let max = state.max === '' ? Infinity : Number(state.max);
    let swapped = false;
    if (min > max) {
        const temp = min; min = max; max = temp;
        swapped = true;
    }
    el.priceHint.textContent = swapped ? t('priceSwapped') : '';

    const list = BAGS.filter(function (bag) {
        // search: matches name, region or material
        const text = (bag.name + ' ' + bag.region + ' ' + bag.material).toLowerCase();
        const matchesSearch = words === '' || text.indexOf(words) !== -1;
        // region checkboxes: nothing checked = every region
        const matchesRegion = state.regions.length === 0 || state.regions.indexOf(bag.region) !== -1;
        const matchesMaterial = state.material === '' || bag.material === state.material;
        const matchesPrice = bag.price >= min && bag.price <= max;
        return matchesSearch && matchesRegion && matchesMaterial && matchesPrice;
    });

    // sorting ("featured" keeps the original order)
    if (state.sort === 'name') {
        list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    } else if (state.sort === 'low') {
        list.sort(function (a, b) { return a.price - b.price; });
    } else if (state.sort === 'high') {
        list.sort(function (a, b) { return b.price - a.price; });
    }
    return list;
}

// Clear the sidebar filters (region, material, price) and show everything again
function clearAllFilters() {
    state.search = '';
    el.searchInput.value = '';
    state.regions = [];
    state.material = '';
    state.min = '';
    state.max = '';
    state.page = 1;
    el.regionList.querySelectorAll('input').forEach(function (box) { box.checked = false; });
    el.materialSelect.value = '';
    el.minPrice.value = '';
    el.maxPrice.value = '';
    renderAll();
}


/* ============ 6. FEATURE: BAG GRID ============ */
function renderBags() {
    const visible = getVisibleBags();

    // Keep the page number valid (for example after a filter leaves fewer pages)
    const totalPages = Math.max(1, Math.ceil(visible.length / PER_PAGE));
    if (state.page > totalPages) { state.page = totalPages; }

    // Only the bags for the current page
    const start = (state.page - 1) * PER_PAGE;
    const pageBags = visible.slice(start, start + PER_PAGE);

    // Draw one card per bag
    el.bagList.innerHTML = pageBags.map(function (bag) {
        const isSaved = state.saved.indexOf(bag.id) !== -1;
        const label = isSaved ? t('unsave')(bag.name) : t('save')(bag.name);
        return '' +
            '<article class="product">' +
                '<div class="product-photo">' +
                    (bag.image ? '<img src="' + bag.image + '" alt="' + bag.alt + '" loading="lazy"' + (bag.cutout ? ' class="cutout"' : '') + '>' : '<span class="photo-soon">' + t('photoSoon') + '</span>') +
                '</div>' +
                '<div class="product-info">' +
                    '<div class="product-text">' +
                        '<h3 class="product-name"><button type="button" class="product-open" data-open="' + bag.id + '" aria-haspopup="dialog">' + bag.name + '</button></h3>' +
                        '<p class="product-meta">' + bag.region + ' &middot; ' + bag.material + '</p>' +
                        '<span class="product-price">' + formatPrice(bag.price) + '</span>' +
                    '</div>' +
                    '<button type="button" class="heart-btn" data-id="' + bag.id + '" aria-pressed="' + isSaved + '" aria-label="' + label + '">' + HEART_SVG + '</button>' +
                '</div>' +
            '</article>';
    }).join('');

    // Result count above the grid
    el.resultCount.textContent = t('showing')(visible.length === 0 ? 0 : start + 1, start + pageBags.length, visible.length);

    // Show the "no bags found" message when nothing matches
    el.emptyState.hidden = visible.length !== 0;

    renderPagination(totalPages, visible.length);
}


/* ============ 7. FEATURE: PAGINATION ============ */
function renderPagination(totalPages, totalBags) {
    el.pagination.innerHTML = '';
    if (totalBags === 0) { return; }   // nothing to page through

    for (let number = 1; number <= totalPages; number++) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = number;
        button.dataset.page = number;
        button.setAttribute('aria-label', t('pageLabel')(number));
        if (number === state.page) { button.setAttribute('aria-current', 'page'); }
        el.pagination.appendChild(button);
    }
}


/* ============ 8. FEATURE: SAVED BAGS (hearts + drawer) ============ */

// Add or remove a bag from the saved list
function toggleSaved(id) {
    const index = state.saved.indexOf(id);
    if (index === -1) {
        state.saved.push(id);
    } else {
        state.saved.splice(index, 1);
    }
    storeSetting('habinatin-saved', state.saved);
    updateSavedUI();
}

// Update everything that shows saved bags: card hearts, navbar badge, count text, drawer list
function updateSavedUI() {
    // hearts on the cards
    el.bagList.querySelectorAll('.heart-btn').forEach(function (button) {
        const bag = findBag(button.dataset.id);
        const isSaved = state.saved.indexOf(bag.id) !== -1;
        button.setAttribute('aria-pressed', isSaved);
        button.setAttribute('aria-label', isSaved ? t('unsave')(bag.name) : t('save')(bag.name));
    });

    // badge on the navbar heart (hidden when 0)
    el.savedBadge.textContent = state.saved.length;
    el.savedBadge.hidden = state.saved.length === 0;

    // "n saved" at the top right of the grid
    el.savedCount.textContent = t('savedCount')(state.saved.length);

    // list inside the drawer
    el.drawerList.innerHTML = state.saved.map(function (id) {
        const bag = findBag(id);
        return '' +
            '<li class="drawer-item">' +
                (bag.image ? '<img src="' + bag.image + '" alt="' + bag.alt + '"' + (bag.cutout ? ' class="cutout"' : '') + '>' : '') +
                '<div class="info">' +
                    '<strong>' + bag.name + '</strong>' +
                    '<span>' + bag.region + ' &middot; ' + bag.material + '</span>' +
                    '<span class="price">' + formatPrice(bag.price) + '</span>' +
                '</div>' +
                '<button type="button" class="remove" data-id="' + bag.id + '">' + t('remove') + '</button>' +
            '</li>';
    }).join('');
    updateDialogSave();
    el.drawerEmpty.hidden = state.saved.length !== 0;
    el.drawerList.hidden = state.saved.length === 0;
    el.drawerClearAll.hidden = state.saved.length === 0;
}

// Open / close the drawer
function openDrawer() {
    el.overlay.hidden = false;
    el.drawer.classList.add('is-open');
    el.drawer.setAttribute('aria-hidden', 'false');
    el.navSaved.setAttribute('aria-expanded', 'true');
    el.drawerClose.focus();
}
function closeDrawer() {
    el.overlay.hidden = true;
    el.drawer.classList.remove('is-open');
    el.drawer.setAttribute('aria-hidden', 'true');
    el.navSaved.setAttribute('aria-expanded', 'false');
    el.navSaved.focus();
}


/* ============ 9. FEATURE: LANGUAGE TOGGLE (EN / FIL) ============ */
function applyLanguage() {
    // put the page back in normal letters first, then write the new language
    if (window.HabiBaybayin) { window.HabiBaybayin.set(false); }
    document.documentElement.lang = textLang();

    // plain text
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
        node.textContent = t(node.dataset.i18n);
    });
    // placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (node) {
        node.placeholder = t(node.dataset.i18nPlaceholder);
    });
    // aria-labels for icon-only controls
    document.querySelectorAll('[data-i18n-aria]').forEach(function (node) {
        node.setAttribute('aria-label', t(node.dataset.i18nAria));
    });

    // highlight the active language button
    el.langButtons.forEach(function (button) {
        button.setAttribute('aria-pressed', button.dataset.lang === state.lang);
    });

    // the contact message goes back to its hint text in the new language
    if (!el.contactMsg.classList.contains('ok') && !el.contactMsg.classList.contains('error')) {
        el.contactMsg.textContent = t('contactHint');
    }

    // the inquiry message goes back to its hint text too
    if (!el.inqMsg.classList.contains('ok') && !el.inqMsg.classList.contains('error')) {
        el.inqMsg.textContent = t('inqHint');
    }
    // if a bag popup is open, redraw its text in the new language
    if (openBagId) { fillDialog(findBag(openBagId)); }

    // redraw the parts that are built by JavaScript
    renderAll();

    // Baybayin: rewrite the Filipino text in Baybayin script
    if (window.HabiI18n) { window.HabiI18n.set(textLang()); }   // anything not covered above (i18n.js)
    if (window.HabiBaybayin) { window.HabiBaybayin.set(state.lang === 'bay'); }
}


/* ============ 10. FEATURE: CONTACT FORM ============ */
function handleContactSubmit(event) {
    event.preventDefault();
    const email = el.contactEmail.value.trim();
    const looksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    el.contactMsg.classList.remove('ok', 'error');
    el.contactEmail.classList.remove('invalid');

    if (!looksValid) {
        el.contactMsg.textContent = t('contactError');
        el.contactMsg.classList.add('error');
        el.contactEmail.classList.add('invalid');
        el.contactEmail.focus();
        return;
    }
    // This is a front-end demo: nothing is sent to a server yet.
    el.contactMsg.textContent = t('contactOk')(email);
    el.contactMsg.classList.add('ok');
    el.contactEmail.value = '';
}


/* ============ 10b. FEATURE: BAG DETAILS POPUP + INQUIRY FORM ============ */
let openBagId = null;                        // id of the bag shown in the popup (null = closed)
const INQUIRY_KEY = 'habinatin-inquiries';   // admin.js reads this same key

// Pick the English or Filipino half of a [en, fil] pair
function pick(pair) {
    return textLang() === 'fil' ? pair[1] : pair[0];
}

// Put one bag's details into the popup (does not touch the inquiry form)
function fillDialog(bag) {
    const info = bag;   // days, weaver, technique and pattern come from bags-data.js
    el.dlgImg.src = bag.image;
    el.dlgImg.alt = bag.alt;
    el.dlgImg.classList.toggle('cutout', !!bag.cutout);
    el.dlgName.textContent = bag.name;
    el.dlgMeta.textContent = bag.region + ' · ' + t('handwoven') + ' ' + bag.material.toLowerCase();
    el.dlgPrice.textContent = formatPrice(bag.price);
    el.dlgWeaver.textContent = pick(info.weaver);
    el.dlgMaterial.textContent = bag.material;
    el.dlgTechnique.textContent = pick(info.technique);
    el.dlgTime.textContent = info.days ? t('days')(info.days) : '—';
    el.dlgPattern.textContent = pick(info.pattern);
    updateDialogSave();
}

// The "Save to favorites" button follows the same saved list as the card hearts
function updateDialogSave() {
    if (!openBagId) { return; }
    const isSaved = state.saved.indexOf(openBagId) !== -1;
    el.dlgSave.setAttribute('aria-pressed', isSaved);
    el.dlgSaveText.textContent = isSaved ? t('savedFav') : t('saveFav');
}

function openBag(id) {
    const bag = findBag(id);
    if (!bag) { return; }
    openBagId = id;
    fillDialog(bag);
    // fresh form + messages for each bag
    el.inqForm.reset();
    el.inqForm.querySelectorAll('.invalid').forEach(function (node) { node.classList.remove('invalid'); });
    el.inqMsg.classList.remove('ok', 'error');
    el.inqMsg.textContent = t('inqHint');
    el.dlgShareMsg.textContent = '';
    if (!el.dialog.open) { el.dialog.showModal(); }
    el.dialog.scrollTop = 0;
    document.body.classList.add('dialog-open');
    // put the bag in the address bar so the link can be shared
    history.replaceState(null, '', '#bag=' + id);
}

// Close the popup and tidy up. Called directly (not only from the dialog's "close" event)
// because some browsers do not send that event reliably.
function closeBag() {
    if (el.dialog.open) { el.dialog.close(); }
    onDialogClosed();
}

// Tidy up after the popup closes. Safe to run twice (from closeBag and the "close" event).
function onDialogClosed() {
    if (!openBagId) { return; }
    const id = openBagId;
    openBagId = null;
    document.body.classList.remove('dialog-open');
    history.replaceState(null, '', location.pathname + location.search);
    // send keyboard focus back to the card that opened it
    const opener = el.bagList.querySelector('[data-open="' + id + '"]');
    if (opener) { opener.focus(); }
}

// Share story: the phone share sheet if there is one, otherwise copy the link
function shareBag() {
    const bag = findBag(openBagId);
    const url = location.origin + location.pathname + '#bag=' + bag.id;
    if (navigator.share) {
        navigator.share({ title: bag.name + ' – HabiNatin', text: pick(bag.pattern), url: url })
            .catch(function () { /* share sheet closed: nothing to do */ });
        return;
    }
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(function () {
            el.dlgShareMsg.textContent = t('shareCopied');
        }, function () {
            el.dlgShareMsg.textContent = t('shareFailed') + url;
        });
    } else {
        el.dlgShareMsg.textContent = t('shareFailed') + url;
    }
}

// Inquiry form: check the fields, then keep the inquiry for the admin page
function handleInquirySubmit(event) {
    event.preventDefault();
    const name = el.inqName.value.trim();
    const email = el.inqEmail.value.trim();
    const qty = Number(el.inqQty.value);
    const message = el.inqMessage.value.trim();
    const type = el.inqType.value;

    el.inqForm.querySelectorAll('.invalid').forEach(function (node) { node.classList.remove('invalid'); });
    el.inqMsg.classList.remove('ok', 'error');

    // The first problem found wins: its box turns red and gets the focus
    let problem = null;
    if (name === '') {
        problem = [el.inqName, 'inqNameError'];
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        problem = [el.inqEmail, 'inqEmailError'];
    } else if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
        problem = [el.inqQty, 'inqQtyError'];
    } else if (type !== 'buy' && message === '') {
        problem = [el.inqMessage, 'inqMsgError'];   // only "I want to buy" can be sent without a message
    }
    if (problem) {
        problem[0].classList.add('invalid');
        problem[0].focus();
        el.inqMsg.textContent = t(problem[1]);
        el.inqMsg.classList.add('error');
        return;
    }

    // Front-end demo: the inquiry is kept in this browser (localStorage) and
    // admin.html lists it under Inquiries. Nothing is emailed yet.
    const bag = findBag(openBagId);
    const list = loadSetting(INQUIRY_KEY, []);
    list.unshift({
        id: 'inq-' + Date.now(),
        bagId: bag.id, bag: bag.name,
        name: name, email: email, type: type, qty: qty, message: message,
        status: 'New', date: new Date().toISOString()
    });
    storeSetting(INQUIRY_KEY, list);

    el.inqForm.reset();
    el.inqMsg.textContent = t('inqOk')(email);
    el.inqMsg.classList.add('ok');
}


/* ============ DRAW EVERYTHING ============ */
function renderAll() {
    renderBags();
    updateSavedUI();
}


/* ============ 11. EVENTS ============ */

// Search: runs when you press the SEARCH button or Enter...
el.searchForm.addEventListener('submit', function (event) {
    event.preventDefault();
    state.search = el.searchInput.value;
    state.page = 1;
    renderAll();
});
// ...and also while you type
el.searchInput.addEventListener('input', function () {
    state.search = el.searchInput.value;
    state.page = 1;
    renderAll();
});

// Sort dropdown
el.sortSelect.addEventListener('change', function () {
    state.sort = el.sortSelect.value;
    state.page = 1;
    renderAll();
});

// Region checkboxes (one listener on the list handles every box)
el.regionList.addEventListener('change', function () {
    state.regions = Array.from(el.regionList.querySelectorAll('input:checked')).map(function (box) {
        return box.value;
    });
    state.page = 1;
    renderAll();
});

// Material dropdown
el.materialSelect.addEventListener('change', function () {
    state.material = el.materialSelect.value;
    state.page = 1;
    renderAll();
});

// Price range boxes
el.minPrice.addEventListener('input', function () {
    state.min = el.minPrice.value;
    state.page = 1;
    renderAll();
});
el.maxPrice.addEventListener('input', function () {
    state.max = el.maxPrice.value;
    state.page = 1;
    renderAll();
});

// CLEAR FILTERS buttons (sidebar + empty message)
el.clearFilters.addEventListener('click', clearAllFilters);
el.emptyClear.addEventListener('click', clearAllFilters);

// Heart buttons on the cards; clicking anywhere else on a card opens its details
el.bagList.addEventListener('click', function (event) {
    const button = event.target.closest('.heart-btn');
    if (button) { toggleSaved(button.dataset.id); return; }
    const opener = event.target.closest('[data-open]');
    if (opener) { openBag(opener.dataset.open); }
});

// Bag popup buttons
el.dlgClose.addEventListener('click', closeBag);
el.dialog.addEventListener('close', onDialogClosed);
el.dialog.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') { event.preventDefault(); closeBag(); }
});
el.dialog.addEventListener('click', function (event) {
    // a click on the dark area outside the box lands on the dialog itself
    if (event.target === el.dialog) { closeBag(); }
});
el.dlgSave.addEventListener('click', function () { toggleSaved(openBagId); });
el.dlgShare.addEventListener('click', shareBag);
el.dlgInquire.addEventListener('click', function () {
    el.inqForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.inqName.focus({ preventScroll: true });
});
el.inqForm.addEventListener('submit', handleInquirySubmit);
el.inqForm.addEventListener('input', function (event) {
    event.target.classList.remove('invalid');   // typing again clears the red error state
});

// Page number boxes
el.pagination.addEventListener('click', function (event) {
    const button = event.target.closest('button');
    if (!button) { return; }
    state.page = Number(button.dataset.page);
    renderAll();
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Navbar: search icon jumps to the search bar
el.navSearch.addEventListener('click', function () {
    document.getElementById('top').scrollIntoView({ behavior: 'smooth' });
    el.searchInput.focus({ preventScroll: true });
});

// Navbar: contact icon scrolls to the footer form (the link does the scrolling) and focuses the box
el.navContact.addEventListener('click', function () {
    el.contactEmail.focus({ preventScroll: true });
});

// Navbar: heart opens the saved drawer
el.navSaved.addEventListener('click', openDrawer);

// Drawer: close button, dark area, Escape key
el.drawerClose.addEventListener('click', closeDrawer);
el.overlay.addEventListener('click', closeDrawer);
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && el.drawer.classList.contains('is-open')) { closeDrawer(); }
});

// Drawer: remove one bag / clear all
el.drawerList.addEventListener('click', function (event) {
    const button = event.target.closest('.remove');
    if (button) { toggleSaved(button.dataset.id); }
});
el.drawerClearAll.addEventListener('click', function () {
    state.saved = [];
    storeSetting('habinatin-saved', state.saved);
    updateSavedUI();
});

// Language buttons
el.langButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        state.lang = button.dataset.lang;
        storeSetting('habinatin-lang', state.lang);
        applyLanguage();
    });
});

// Contact form
el.contactForm.addEventListener('submit', handleContactSubmit);
el.contactEmail.addEventListener('input', function () {
    // typing again clears the red error state
    el.contactEmail.classList.remove('invalid');
});


// Filter panel: always open on desktop, starts closed on phones (tap FILTER to open it)
const phoneScreen = window.matchMedia('(max-width: 800px)');
function syncFilterPanel() {
    el.filterPanel.open = !phoneScreen.matches;
}
phoneScreen.addEventListener('change', syncFilterPanel);


/* ============ 12. START ============
   Runs once when the page loads. */
(function start() {
    // restore saved bags + language from the last visit (ignore ids that no longer exist)
    state.saved = loadSetting('habinatin-saved', []).filter(function (id) { return findBag(id); });
    const savedLang = loadSetting('habinatin-lang', 'en');
    state.lang = ['en', 'fil', 'bay'].indexOf(savedLang) >= 0 ? savedLang : 'en';

    syncFilterPanel();
    buildRegionFilters();
    buildMaterialOptions();
    applyLanguage();   // also draws the bags

    // a shared link like bag.html#bag=local-kalinga opens that bag's popup
    const linked = location.hash.match(/^#bag=(.+)$/);
    if (linked && findBag(decodeURIComponent(linked[1]))) { openBag(decodeURIComponent(linked[1])); }

    // the navbar on other pages links here: #search focuses the search box, #saved opens the drawer
    if (location.hash === '#search') { el.searchInput.focus(); }
    if (location.hash === '#saved') { openDrawer(); }
})();
