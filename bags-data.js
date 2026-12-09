/* =====================================================
   bags-data.js - THE BAG CATALOG, shared by the whole site.
     - bag.html shows every "Published" bag
     - index.html shows the bags marked "featured" under FEATURED BAGS
     - admin.html lists every bag and can add, edit and delete them
   The admin's changes are saved in this browser (localStorage, key
   "habinatin-bags"). Until the admin changes something, the list below is used.

   Each bag:
     id        short unique name used in links (bag.html#bag=<id>)
     status    'Published' (shown on the site) or 'Draft' (hidden)
     featured  true = shown on the homepage
     image     photo path or link; cutout = true when it has no background
     desc      short description [English, Filipino] for the homepage card
     days, weaver, technique, pattern   details shown in the bag popup
   ===================================================== */
(function () {
    'use strict';

    const DEFAULT_BAGS = [
    { id: "ilocano-inabel", name: "Ilocano Inabel", region: "Ilocos Norte", material: "Cotton", price: 1450,
      status: 'Published', featured: true,
      image: "images/bag-ilocano-inabel-cutout.png", cutout: true, alt: "Black and white plaid Inabel tote bag with leather straps",
      desc: ["Crisp plaid handwoven on traditional wooden looms.",
             "Malinis na plaid na hinabi sa tradisyonal na kahoy na habihan."],
      days: 4,
      weaver: ["Inabel weavers of Paoay", "Mga manghahabi ng Inabel sa Paoay"],
      technique: ["Foot-pedal wooden loom (abel Iloko)", "Kahoy na habihang may pedal (abel Iloko)"],
      pattern: ["The black-and-white checks echo the everyday Inabel blankets of Ilocos, where a tight, even plaid is the mark of a careful weaver and a cloth made to last.",
                "Ang itim at puting kuwadro ay hango sa mga kumot na Inabel ng Ilocos, kung saan ang masinsin at pantay na plaid ay tanda ng maingat na manghahabi at telang pangmatagalan."] },
    { id: "igorot-weave", name: "Igorot Weaving Traditions", region: "Cordillera", material: "Cotton", price: 1850,
      status: 'Published', featured: true,
      image: "images/bag-igorot-weave-cutout.png", cutout: true, alt: "Green striped handwoven Igorot bag",
      desc: ["Bold mountain stripes carried from the Cordillera highlands.",
             "Matitingkad na guhit mula sa kabundukan ng Cordillera."],
      days: 6,
      weaver: ["Weavers of the Cordillera highlands", "Mga manghahabi ng kabundukan ng Cordillera"],
      technique: ["Backstrap loom", "Habihang nakatali sa baywang (backstrap loom)"],
      pattern: ["Green and white stripes recall rice terraces and mountain forests. Striped bands in Cordillera cloth often show where a weaver and her community come from.",
                "Ang berde at puting guhit ay nagpapaalala sa hagdan-hagdang palayan at kagubatan ng bundok. Ang mga guhit sa telang Cordillera ay madalas nagpapakita kung saan nagmula ang manghahabi at ang kanyang komunidad."] },
    { id: "bicolano-abaca", name: "Bicolano Abaca", region: "Bicol", material: "Abaca", price: 1200,
      status: 'Published', featured: true,
      image: "images/bag-bicolano-abaca-cutout.png", cutout: true, alt: "Red striped abaca handbag with wooden bead handles",
      desc: ["Sturdy abaca fiber with hand-strung wooden bead handles.",
             "Matibay na hibla ng abaka na may hawakang gawa sa butil ng kahoy."],
      days: 5,
      weaver: ["Abaca weavers of Bicol", "Mga manghahabi ng abaka sa Bikol"],
      technique: ["Handloom with hand-stripped abaca", "Habihang-kamay gamit ang abakang hinimay sa kamay"],
      pattern: ["Red bands on natural abaca celebrate the fiber Bicol is known for. The wooden bead handles are strung by hand to finish the piece.",
                "Ang pulang guhit sa natural na abaka ay pagdiriwang sa hiblang kilala sa Bikol. Ang hawakang butil ng kahoy ay isa-isang tinuhog sa kamay."] },
    { id: "samar-tikog", name: "Samar Tikog", region: "Samar", material: "Tikog", price: 980,
      status: 'Published', featured: false,
      image: "images/bag-samar-tikog.png", cutout: false, alt: "Tikog tote woven in a diagonal check with leather handles",
      desc: ["The diagonal check comes from plaiting dyed and natural tikog strips over and under each other, the same way Basey families weave their sleeping mats.",
             "Ang pahilis na kuwadro ay mula sa paglalala ng tinina at natural na tikog na salit-salitan, gaya ng paghabi ng mga pamilya sa Basey ng kanilang banig."],
      days: 5,
      weaver: ["Banig weavers of Basey", "Mga manghahabi ng banig sa Basey"],
      technique: ["Hand-plaited tikog, no loom", "Nilala sa kamay na tikog, walang habihan"],
      pattern: ["The diagonal check comes from plaiting dyed and natural tikog strips over and under each other, the same way Basey families weave their sleeping mats.",
                "Ang pahilis na kuwadro ay mula sa paglalala ng tinina at natural na tikog na salit-salitan, gaya ng paghabi ng mga pamilya sa Basey ng kanilang banig."] },
    { id: "bohol-rattan", name: "Bohol Rattan", region: "Bohol", material: "Rattan", price: 1600,
      status: 'Published', featured: false,
      image: "images/bag-bohol-rattan.png", cutout: true, alt: "Rattan basket bag with a dark diamond pattern and cane handles",
      desc: ["The dark diamond band is built row by row.",
             "Ang madilim na hanay ng diyamante ay binuo nang paisa-isang hilera."],
      days: 7,
      weaver: ["Rattan crafters of Bohol", "Mga manggagawa ng rattan sa Bohol"],
      technique: ["Hand-woven rattan over a frame", "Rattan na hinabi sa kamay sa ibabaw ng balangkas"],
      pattern: ["The dark diamond band is built row by row. Diamonds are a shape found across Philippine basketry, linking every row into one strong whole.",
                "Ang madilim na hanay ng diyamante ay binuo nang paisa-isang hilera. Karaniwan ang hugis-diyamante sa paglalala ng Pilipinas, na nagbubuklod sa bawat hilera para maging matibay."] },
    { id: "aklanon-pina-seda", name: "Aklanon Piña-Seda", region: "Aklan", material: "Piña", price: 3200,
      status: 'Published', featured: false,
      image: "images/bag-aklanon-Piña-seda.png", cutout: false, alt: "Brown tote with embroidered flowers and leather handles",
      desc: ["Floral embroidery has long decorated piña, the fine cloth of the barong.",
             "Matagal nang pinapalamutian ng burdang bulaklak ang piña, ang pinong tela ng barong."],
      days: 14,
      weaver: ["Piña weavers of Kalibo", "Mga manghahabi ng piña sa Kalibo"],
      technique: ["Handloom weaving with hand embroidery", "Habihang-kamay na may burdang-kamay"],
      pattern: ["Floral embroidery has long decorated piña, the fine cloth of the barong. Each flower shows hours of patient hand stitching.",
                "Matagal nang pinapalamutian ng burdang bulaklak ang piña, ang pinong tela ng barong. Bawat bulaklak ay bunga ng ilang oras na matiyagang pagbuburda."] },
    { id: "miagao-hablon", name: "Miagao Hablon", region: "Iloilo", material: "Cotton", price: 1350,
      status: 'Published', featured: false,
      image: "images/bag-miagao-hablon.png", cutout: false, alt: "Striped hablon tote with leather handles and a tassel",
      desc: ["Hablon stripes are counted thread by thread.",
             "Ang mga guhit ng hablon ay binibilang nang sinulid-sinulid."],
      days: 4,
      weaver: ["Hablon weavers of Miagao", "Mga manghahabi ng hablon sa Miagao"],
      technique: ["Wooden handloom", "Kahoy na habihang-kamay"],
      pattern: ["Hablon stripes are counted thread by thread. Bright, even bands of color are a hallmark of Miagao weaving.",
                "Ang mga guhit ng hablon ay binibilang nang sinulid-sinulid. Ang matingkad at pantay na kulay ay tatak ng paghahabi sa Miagao."] },
    { id: "tnalak", name: "South Cotabato T'nalak", region: "South Cotabato", material: "Abaca", price: 2100,
      status: 'Published', featured: false,
      image: "images/bag-southcotabato-t'nalak.png", cutout: false, alt: "Dark red t'nalak tote with a cream diamond pattern",
      desc: ["T’nalak designs are said to come to weavers in their dreams.",
             "Sinasabing dumarating sa panaginip ng manghahabi ang disenyo ng t’nalak."],
      days: 21,
      weaver: ["T’boli dreamweavers of Lake Sebu", "Mga T’boli na manghahabi ng panaginip sa Lake Sebu"],
      technique: ["Tie-dyed abaca (ikat) on a backstrap loom", "Abakang itinali at tinina (ikat) sa backstrap loom"],
      pattern: ["T’nalak designs are said to come to weavers in their dreams. The cream diamonds on deep red follow the T’boli colors of earth red, black and natural abaca.",
                "Sinasabing dumarating sa panaginip ng manghahabi ang disenyo ng t’nalak. Ang kremang diyamante sa malalim na pula ay sumusunod sa mga kulay ng T’boli: pula ng lupa, itim at natural na abaka."] },
    { id: "basilan-yakan", name: "Basilan Yakan", region: "Basilan", material: "Cotton", price: 1700,
      status: 'Published', featured: false,
      image: "images/bag-basilan-Yakan.png", cutout: false, alt: "Yakan tote with a bold geometric pattern and leather handles",
      desc: ["Yakan cloth is known for bold geometric shapes such as diamonds, zigzags and stripes, woven in bright colors that make each piece easy to recognize.",
             "Kilala ang telang Yakan sa matatapang na hugis gaya ng diyamante, zigzag at guhit, na hinabi sa matitingkad na kulay kaya madaling makilala."],
      days: 10,
      weaver: ["Yakan weavers of Lamitan", "Mga manghahabi ng Yakan sa Lamitan"],
      technique: ["Backstrap loom", "Habihang nakatali sa baywang (backstrap loom)"],
      pattern: ["Yakan cloth is known for bold geometric shapes such as diamonds, zigzags and stripes, woven in bright colors that make each piece easy to recognize.",
                "Kilala ang telang Yakan sa matatapang na hugis gaya ng diyamante, zigzag at guhit, na hinabi sa matitingkad na kulay kaya madaling makilala."] },
    { id: "maguindanao-inaul", name: "Maguindanao Inaul", region: "Maguindanao", material: "Silk blend", price: 2400,
      status: 'Published', featured: false,
      image: "images/bag-maguindanao-inaul.png", cutout: false, alt: "Inaul tote in purple, green and pink with dark leather handles",
      desc: ["Inaul is a royal Maguindanaon cloth.",
             "Ang Inaul ay maharlikang tela ng Maguindanaon."],
      days: 10,
      weaver: ["Inaul weavers of Maguindanao", "Mga manghahabi ng Inaul sa Maguindanao"],
      technique: ["Handloom", "Habihang-kamay"],
      pattern: ["Inaul is a royal Maguindanaon cloth. Its rich purples, greens and pinks in grid patterns were once worn for important occasions.",
                "Ang Inaul ay maharlikang tela ng Maguindanaon. Ang matingkad na lila, berde at rosas na pa-kuwadrong disenyo ay isinusuot noon sa mahahalagang okasyon."] },
    { id: "local-binakol", name: "Binakol Sling Bag", region: "Ilocos Norte", material: "Cotton", price: 1450,
      status: 'Published', featured: false,
      image: "images/bag-binakol-sling.png", cutout: true, alt: "Tan and white woven sling bag with a cream resin chain strap",
      desc: ["Binakol patterns create a wave-like illusion that is believed to confuse and ward off bad spirits.",
             "Ang disenyong binakol ay lumilikha ng parang alon na ilusyon na pinaniniwalaang nakalilito at nagtataboy sa masasamang espiritu."],
      days: 5,
      weaver: ["Binakol weavers of Ilocos", "Mga manghahabi ng binakol sa Ilocos"],
      technique: ["Foot-pedal wooden loom (abel Iloko)", "Kahoy na habihang may pedal (abel Iloko)"],
      pattern: ["Binakol patterns create a wave-like illusion that is believed to confuse and ward off bad spirits.",
                "Ang disenyong binakol ay lumilikha ng parang alon na ilusyon na pinaniniwalaang nakalilito at nagtataboy sa masasamang espiritu."] },
    { id: "local-kalinga", name: "Kalinga Backpack", region: "Cordillera", material: "Rattan", price: 2200,
      status: 'Published', featured: false,
      image: "images/bag-kalinga-backpack.png", cutout: true, alt: "Woven rattan backpack with braided straps and an M on the front",
      desc: ["Backpack baskets like this are carried to the fields and the forest.",
             "Ang ganitong basket na pasan ay dinadala sa bukid at gubat."],
      days: 8,
      weaver: ["Basket weavers of the Cordillera", "Mga manlalala ng basket sa Cordillera"],
      technique: ["Hand-woven rattan, herringbone weave", "Rattan na hinabi sa kamay, habing herringbone"],
      pattern: ["Backpack baskets like this are carried to the fields and the forest. The tight herringbone weave keeps them light but strong.",
                "Ang ganitong basket na pasan ay dinadala sa bukid at gubat. Ang masinsing habing herringbone ang nagpapanatili ritong magaan pero matibay."] },
    { id: "local-sinamay", name: "Sinamay Clutch", region: "Bicol", material: "Abaca", price: 850,
      status: 'Published', featured: false,
      image: "images/bag-sinamay-clutch.png", cutout: true, alt: "Teal sinamay clutch with a small bow across the flap",
      desc: ["Sinamay’s open crosshatch weave lets light pass through.",
             "Ang bukas at salikop na habi ng sinamay ay pinadadaan ang liwanag."],
      days: 3,
      weaver: ["Sinamay weavers of Bicol", "Mga manghahabi ng sinamay sa Bikol"],
      technique: ["Handloom sinamay, shaped and stiffened", "Sinamay sa habihang-kamay, hinubog at pinatigas"],
      pattern: ["Sinamay’s open crosshatch weave lets light pass through. The small bow is folded from the same cloth, a finishing touch borrowed from Filipino formal wear.",
                "Ang bukas at salikop na habi ng sinamay ay pinadadaan ang liwanag. Ang maliit na laso ay tiniklop mula sa parehong tela, hango sa pormal na kasuotang Pilipino."] },
    { id: "local-basey", name: "Basey Banig Tote", region: "Samar", material: "Tikog", price: 980,
      status: 'Published', featured: false,
      image: "images/bag-basey-banig-tote.png", cutout: true, alt: "Colorful banig tote woven with a painted face, scarf-wrapped handles and tassels",
      desc: ["The bold face design shows how Basey weavers mix traditional plaiting with modern, pop-art color.",
             "Ipinapakita ng matapang na disenyong mukha kung paano pinagsasama ng mga manghahabi sa Basey ang tradisyonal na paglala at makabagong pop-art na kulay."],
      days: 6,
      weaver: ["Banig weavers of Basey", "Mga manghahabi ng banig sa Basey"],
      technique: ["Hand-plaited tikog in dyed strips", "Nilala sa kamay na tikog na tinina"],
      pattern: ["The bold face design shows how Basey weavers mix traditional plaiting with modern, pop-art color.",
                "Ipinapakita ng matapang na disenyong mukha kung paano pinagsasama ng mga manghahabi sa Basey ang tradisyonal na paglala at makabagong pop-art na kulay."] },
    { id: "local-buri-market", name: "Buri Market Bag", region: "Bohol", material: "Buri", price: 650,
      status: 'Published', featured: false,
      image: "images/bag-buri-market-bag.png", cutout: true, alt: "Plain woven buri market tote with long braided handles",
      desc: ["This simple diagonal plait is the classic market bag of Filipino towns: sturdy, light and made to carry a day’s shopping.",
             "Ang simpleng pahilis na lala ay ang klasikong bayong sa palengke ng mga bayan sa Pilipinas: matibay, magaan at ginawa para sa pamimili sa isang araw."],
      days: 3,
      weaver: ["Buri weavers of Bohol", "Mga manghahabi ng buri sa Bohol"],
      technique: ["Hand-plaited buri palm", "Nilala sa kamay na buri"],
      pattern: ["This simple diagonal plait is the classic market bag of Filipino towns: sturdy, light and made to carry a day’s shopping.",
                "Ang simpleng pahilis na lala ay ang klasikong bayong sa palengke ng mga bayan sa Pilipinas: matibay, magaan at ginawa para sa pamimili sa isang araw."] },
    { id: "local-aklan", name: "Aklan Abaca Bayong", region: "Aklan", material: "Abaca", price: 900,
      status: 'Published', featured: false,
      image: "images/bag-aklan-abaca-bayong.png", cutout: true, alt: "Black abaca bag with a painted portrait panel and wooden bead handles",
      desc: ["The painted portrait of a young Filipina with leaves in her hair honors the women who carry weaving traditions forward.",
             "Ang ipinintang larawan ng dalagang Pilipina na may dahon sa buhok ay parangal sa kababaihang nagpapatuloy ng tradisyon ng paghahabi."],
      days: 5,
      weaver: ["Abaca weavers of Aklan", "Mga manghahabi ng abaka sa Aklan"],
      technique: ["Hand-woven abaca with a hand-painted panel", "Abakang hinabi sa kamay na may ipinintang larawan"],
      pattern: ["The painted portrait of a young Filipina with leaves in her hair honors the women who carry weaving traditions forward.",
                "Ang ipinintang larawan ng dalagang Pilipina na may dahon sa buhok ay parangal sa kababaihang nagpapatuloy ng tradisyon ng paghahabi."] },
    { id: "local-hablon", name: "Hablon Tote", region: "Iloilo", material: "Cotton", price: 1350,
      status: 'Published', featured: false,
      image: "images/bag-hablon-tote.png", cutout: true, alt: "Green and blue striped hablon tote with embroidered flowers",
      desc: ["Green and blue stripes recall Iloilo’s fields and sea, and the embroidered flowers add a soft, handmade touch.",
             "Ang berde at asul na guhit ay nagpapaalala sa bukid at dagat ng Iloilo, at ang burdang bulaklak ay nagdaragdag ng malambot na gawang-kamay na ganda."],
      days: 5,
      weaver: ["Hablon weavers of Iloilo", "Mga manghahabi ng hablon sa Iloilo"],
      technique: ["Wooden handloom with hand embroidery", "Kahoy na habihang-kamay na may burda"],
      pattern: ["Green and blue stripes recall Iloilo’s fields and sea, and the embroidered flowers add a soft, handmade touch.",
                "Ang berde at asul na guhit ay nagpapaalala sa bukid at dagat ng Iloilo, at ang burdang bulaklak ay nagdaragdag ng malambot na gawang-kamay na ganda."] },
    { id: "local-tnalak-shoulder", name: "T’nalak Shoulder Bag", region: "South Cotabato", material: "Abaca", price: 2500,
      status: 'Published', featured: false,
      image: "images/bag-tnalak-shoulder.png", cutout: true, alt: "Black, red and cream t'nalak shoulder bag",
      desc: ["The flame-like red, black and cream lines come from tying the fibers before dyeing.",
             "Ang parang apoy na pula, itim at kremang linya ay mula sa pagtatali ng hibla bago tinain."],
      days: 18,
      weaver: ["T’boli weavers of South Cotabato", "Mga manghahabi ng T’boli sa Timog Cotabato"],
      technique: ["Tie-dyed abaca (ikat) on a backstrap loom", "Abakang itinali at tinina (ikat) sa backstrap loom"],
      pattern: ["The flame-like red, black and cream lines come from tying the fibers before dyeing. This slow ikat method gives t’nalak its soft, feathered edges.",
                "Ang parang apoy na pula, itim at kremang linya ay mula sa pagtatali ng hibla bago tinain. Ang mabagal na paraang ikat ang nagbibigay sa t’nalak ng malambot na gilid."] },
    { id: "local-yakan-sling", name: "Yakan Sling Bag", region: "Basilan", material: "Cotton", price: 1600,
      status: 'Published', featured: false,
      image: "images/bag-yakan-sling.png", cutout: true, alt: "Blue Yakan woven bag trimmed with shell discs and stone beads",
      desc: ["Blue diamonds and stepped triangles are classic Yakan shapes.",
             "Ang asul na diyamante at baytang na tatsulok ay klasikong hugis ng Yakan."],
      days: 9,
      weaver: ["Yakan weavers of Basilan", "Mga manghahabi ng Yakan sa Basilan"],
      technique: ["Backstrap loom with shell and stone beadwork", "Backstrap loom na may palamuting kabibe at bato"],
      pattern: ["Blue diamonds and stepped triangles are classic Yakan shapes. The shell discs and stone beads add sparkle for special occasions.",
                "Ang asul na diyamante at baytang na tatsulok ay klasikong hugis ng Yakan. Ang kabibe at butil na bato ay nagdaragdag ng kinang para sa espesyal na okasyon."] },
    { id: "local-inaul-tote", name: "Inaul Tote", region: "Maguindanao", material: "Cotton", price: 2100,
      status: 'Published', featured: false,
      image: "images/bag-inaul-tote.png", cutout: true, alt: "Cream Inaul tote with a rattan cane panel and square wooden handles",
      desc: ["The woven diamonds and leaf shapes show Inaul’s love of balanced, repeating patterns, paired here with a modern rattan panel.",
             "Ang hinabing diyamante at hugis-dahon ay nagpapakita ng hilig ng Inaul sa balanse at paulit-ulit na disenyo, na sinamahan dito ng makabagong panel na rattan."],
      days: 8,
      weaver: ["Inaul weavers of Maguindanao", "Mga manghahabi ng Inaul sa Maguindanao"],
      technique: ["Handloom with a rattan cane panel", "Habihang-kamay na may panel na rattan"],
      pattern: ["The woven diamonds and leaf shapes show Inaul’s love of balanced, repeating patterns, paired here with a modern rattan panel.",
                "Ang hinabing diyamante at hugis-dahon ay nagpapakita ng hilig ng Inaul sa balanse at paulit-ulit na disenyo, na sinamahan dito ng makabagong panel na rattan."] }
    ];

    // Regions in the same order as the region chips on index.html
    const DEFAULT_REGIONS = ['Ilocos Norte', 'Cordillera', 'Bicol', 'Samar', 'Bohol',
                             'Aklan', 'Iloilo', 'South Cotabato', 'Basilan', 'Maguindanao'];

    const BAGS_KEY = 'habinatin-bags';
    const REGIONS_KEY = 'habinatin-regions';

    function copy(value) { return JSON.parse(JSON.stringify(value)); }

    function read(key) {
        try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
    }
    function write(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
    }

    // Fill in anything an older saved bag is missing, so the site never breaks
    function complete(bag) {
        const text = function (v, fallback) {
            if (Array.isArray(v)) return [v[0] || fallback, v[1] || v[0] || fallback];
            return [v || fallback, v || fallback];
        };
        // the site builds HTML from these short fields, so < > " are not allowed in them
        const clean = function (v) { return String(v || '').replace(/[<>"]/g, '').trim(); };
        return {
            id: clean(bag.id),
            name: clean(bag.name) || 'Untitled bag',
            region: clean(bag.region),
            material: clean(bag.material),
            price: Number(bag.price) || 0,
            status: bag.status === 'Draft' ? 'Draft' : 'Published',
            featured: !!bag.featured,
            image: clean(bag.image) || 'HabiNatinLogo.png',
            cutout: !!bag.cutout,
            alt: clean(bag.alt) || clean(bag.name) || 'Handwoven bag',
            desc: text(bag.desc, ''),
            days: Number(bag.days) || 0,
            weaver: text(bag.weaver, 'Filipino weavers'),
            technique: text(bag.technique, 'Handwoven'),
            pattern: text(bag.pattern, '')
        };
    }

    window.HabiBags = {
        // every bag (the admin's saved list, or the original catalog)
        all: function () {
            const saved = read(BAGS_KEY);
            return (Array.isArray(saved) ? saved : copy(DEFAULT_BAGS)).map(complete);
        },
        // only the bags the public can see
        published: function () {
            return this.all().filter(function (bag) { return bag.status === 'Published'; });
        },
        save: function (list) { return write(BAGS_KEY, list.map(complete)); },
        regions: function () {
            const saved = read(REGIONS_KEY);
            return Array.isArray(saved) ? saved : DEFAULT_REGIONS.slice();
        },
        saveRegions: function (list) { return write(REGIONS_KEY, list); },
        // undo every admin change
        reset: function () {
            try { localStorage.removeItem(BAGS_KEY); localStorage.removeItem(REGIONS_KEY); } catch (e) {}
        },
        // a new unique id from a bag name, e.g. "Abaca Tote" -> "abaca-tote"
        makeId: function (name, list) {
            const base = String(name).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
                .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'bag';
            let id = base, n = 2;
            while (list.some(function (b) { return b.id === id; })) { id = base + '-' + n++; }
            return id;
        }
    };
})();
