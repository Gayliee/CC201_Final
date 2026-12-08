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
   One object per bag. Prices are sample prices; change them to your real ones.
   "cutout" = true for photos with a transparent background. */
const BAGS = [
    { id: 'ilocano-inabel', name: 'Ilocano Inabel', region: 'Ilocos Norte', material: 'Cotton', price: 1450,
      image: 'images/bag-ilocano-inabel-cutout.png', cutout: true,
      alt: 'Black and white plaid Inabel tote bag with leather straps' },
    { id: 'igorot-weave', name: 'Igorot Weaving Traditions', region: 'Cordillera', material: 'Cotton', price: 1850,
      image: 'images/bag-igorot-weave-cutout.png', cutout: true,
      alt: 'Green striped handwoven Igorot bag' },
    { id: 'bicolano-abaca', name: 'Bicolano Abaca', region: 'Bicol', material: 'Abaca', price: 1200,
      image: 'images/bag-bicolano-abaca-cutout.png', cutout: true,
      alt: 'Red striped abaca handbag with wooden bead handles' },
    { id: 'samar-tikog', name: 'Samar Tikog', region: 'Samar', material: 'Tikog', price: 980,
      image: 'images/bag-samar-tikog.png', cutout: false,
      alt: 'Tikog tote woven in a diagonal check with leather handles' },
    { id: 'bohol-rattan', name: 'Bohol Rattan', region: 'Bohol', material: 'Rattan', price: 1600,
      image: 'images/bag-bohol-rattan.png', cutout: true,
      alt: 'Rattan basket bag with a dark diamond pattern and cane handles' },
    { id: 'aklanon-pina-seda', name: 'Aklanon Pi\u00F1a-Seda', region: 'Aklan', material: 'Pi\u00F1a', price: 3200,
      image: 'images/bag-aklanon-Pi\u00F1a-seda.png', cutout: false,
      alt: 'Brown tote with embroidered flowers and leather handles' },
    { id: 'miagao-hablon', name: 'Miagao Hablon', region: 'Iloilo', material: 'Cotton', price: 1350,
      image: 'images/bag-miagao-hablon.png', cutout: false,
      alt: 'Striped hablon tote with leather handles and a tassel' },
    { id: 'tnalak', name: "South Cotabato T'nalak", region: 'South Cotabato', material: 'Abaca', price: 2100,
      image: "images/bag-southcotabato-t'nalak.png", cutout: false,
      alt: "Dark red t'nalak tote with a cream diamond pattern" },
    { id: 'basilan-yakan', name: 'Basilan Yakan', region: 'Basilan', material: 'Cotton', price: 1700,
      image: 'images/bag-basilan-Yakan.png', cutout: false,
      alt: 'Yakan tote with a bold geometric pattern and leather handles' },
    { id: 'maguindanao-inaul', name: 'Maguindanao Inaul', region: 'Maguindanao', material: 'Silk blend', price: 2400,
      image: 'images/bag-maguindanao-inaul.png', cutout: false,
      alt: 'Inaul tote in purple, green and pink with dark leather handles' },

    // Entries from the local catalog, retained alongside the incoming catalog.
    { id: 'local-ilocano-tote', name: 'Ilocano Inabel Tote', region: 'Ilocos Norte', material: 'Cotton', price: 1850, image: 'images/bag-ilocano-inabel-cutout.png', cutout: true, alt: 'Ilocano Inabel Tote' },
    { id: 'local-binakol', name: 'Binakol Sling Bag', region: 'Ilocos Norte', material: 'Cotton', price: 1450 },
    { id: 'local-igorot', name: 'Igorot Weave Shoulder Bag', region: 'Cordillera', material: 'Cotton', price: 1650, image: 'images/bag-igorot-weave-cutout.png', cutout: true, alt: 'Igorot Weave Shoulder Bag' },
    { id: 'local-kalinga', name: 'Kalinga Backpack', region: 'Cordillera', material: 'Cotton', price: 2200 },
    { id: 'local-bicolano', name: 'Bicolano Abaca Handbag', region: 'Bicol', material: 'Abaca', price: 1200, image: 'images/bag-bicolano-abaca-cutout.png', cutout: true, alt: 'Bicolano Abaca Handbag' },
    { id: 'local-sinamay', name: 'Sinamay Clutch', region: 'Bicol', material: 'Abaca', price: 850 },
    { id: 'local-basey', name: 'Basey Banig Tote', region: 'Samar', material: 'Tikog', price: 980 },
    { id: 'local-tikog', name: 'Tikog Coin Pouch', region: 'Samar', material: 'Tikog', price: 350 },
    { id: 'local-buri-market', name: 'Buri Market Bag', region: 'Bohol', material: 'Buri', price: 650 },
    { id: 'local-buri-raffia', name: 'Buri Raffia Sling', region: 'Bohol', material: 'Buri', price: 780 },
    { id: 'local-pina', name: 'Piña Evening Clutch', region: 'Aklan', material: 'Piña', price: 2800 },
    { id: 'local-aklan', name: 'Aklan Abaca Bayong', region: 'Aklan', material: 'Abaca', price: 900 },
    { id: 'local-hablon', name: 'Hablon Tote', region: 'Iloilo', material: 'Cotton', price: 1350 },
    { id: 'local-patadyong', name: 'Patadyong Pouch', region: 'Iloilo', material: 'Cotton', price: 750 },
    { id: 'local-tnalak-shoulder', name: 'T’nalak Shoulder Bag', region: 'South Cotabato', material: 'Abaca', price: 2500 },
    { id: 'local-tnalak-purse', name: 'T’nalak Coin Purse', region: 'South Cotabato', material: 'Abaca', price: 550 },
    { id: 'local-yakan-clutch', name: 'Yakan Saputangan Clutch', region: 'Basilan', material: 'Cotton', price: 1900 },
    { id: 'local-yakan-sling', name: 'Yakan Sling Bag', region: 'Basilan', material: 'Cotton', price: 1600 },
    { id: 'local-inaul-tote', name: 'Inaul Tote', region: 'Maguindanao', material: 'Cotton', price: 2100 },
    { id: 'local-inaul-wristlet', name: 'Inaul Wristlet', region: 'Maguindanao', material: 'Cotton', price: 900 }
];

// Region list in the same order as the region chips on index.html
const REGIONS = ['Ilocos Norte', 'Cordillera', 'Bicol', 'Samar', 'Bohol',
                 'Aklan', 'Iloilo', 'South Cotabato', 'Basilan', 'Maguindanao'];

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
        pageLabel: function (n) { return 'Page ' + n; }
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
        pageLabel: function (n) { return 'Pahina ' + n; }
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
    return TEXT[state.lang][key];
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
    filterPanel: document.getElementById('filterPanel')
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
                        '<h3 class="product-name">' + bag.name + '</h3>' +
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
    document.documentElement.lang = state.lang === 'fil' ? 'fil' : 'en';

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

    // redraw the parts that are built by JavaScript
    renderAll();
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

// Heart buttons on the cards
el.bagList.addEventListener('click', function (event) {
    const button = event.target.closest('.heart-btn');
    if (button) { toggleSaved(button.dataset.id); }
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
    state.lang = loadSetting('habinatin-lang', 'en') === 'fil' ? 'fil' : 'en';

    syncFilterPanel();
    buildRegionFilters();
    buildMaterialOptions();
    applyLanguage();   // also draws the bags
})();
