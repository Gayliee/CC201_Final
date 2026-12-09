/* =====================================================
   blog-data.js - THE BLOG POSTS, shared by the whole site.
     - blog.html shows every post (the one marked "featured" goes on top)
     - index.html shows the posts marked "home" under FROM THE BLOG
     - admin.html lists every post and can add, edit and delete them
   The admin's changes are saved in this browser (localStorage, key
   "habinatin-posts"). Until the admin changes something, the list below is used.

   Each post: category (bags, weaving, textiles or makers), tag (small label),
   date, title, text, image (photo link), source (the outlet), link (the article).
   tagFil / titleFil / textFil are the Filipino versions (shown when FIL is picked).
   ===================================================== */
(function () {
    'use strict';

    const DEFAULT_POSTS = [
        { id: "bea-millan-windorski-carries-a-solihiya", category: "bags", tag: "Celebrity style", date: "Nov 5, 2026",
          featured: true, home: true,
          title: "Bea Millan-Windorski carries a solihiya bag for her Miss Universe send-off",
          text: "Miss Universe Philippines 2026 left in a golden look made with Inabel Bangil fabric, a pawikan brooch, and a solihiya bag celebrating Filipino weaving.",
          tagFil: "Estilo ng artista",
          titleFil: "May dalang solihiya bag si Bea Millan-Windorski sa kanyang pag-alis para sa Miss Universe",
          textFil: "Umalis ang Miss Universe Philippines 2026 suot ang gintong kasuotang gawa sa telang Inabel Bangil, may brooch na pawikan, at may dalang solihiya bag bilang pagdiriwang sa paghahabing Pilipino.",
          image: "https://images.assettype.com/tribune/2026-11-05/8gt3x87h/IMG3070.jpeg?w=900&auto=format&q=70&rect=0%2C146%2C1920%2C1080&h=506&fit=crop",
          source: "Daily Tribune",
          link: "https://tribune.net.ph/amp/story/2026/11/05/bea-millan-windorski-showcases-filipino-heritage-in-miss-universe-2026-departure-outfit" },
        { id: "the-elevated-bayong-could-be-the-luxury", category: "bags", tag: "Bag trends", date: "Apr 23, 2026",
          featured: false, home: true,
          title: "The elevated bayong could be the luxury bag Filipino designers rule",
          text: "Buntal, abaca, wicker and solihiya weaves go high-end, from Zacarias 1925’s cane-and-wicker tote to ARANÁZ’s abaca and raffia Kubo Collection.",
          tagFil: "Uso sa bag",
          titleFil: "Ang pinagandang bayong, maaaring maging luxury bag na pangungunahan ng mga Pilipinong designer",
          textFil: "Nagiging mamahaling moda ang habing buntal, abaka, wicker at solihiya, mula sa tote na yantok at wicker ng Zacarias 1925 hanggang sa Kubo Collection ng ARANÁZ na gawa sa abaka at raffia.",
          image: "https://radar.ph/wp-content/uploads/2026/04/Bayong.jpeg",
          source: "Radar",
          link: "https://radar.ph/elevated-bayongs-or-baskets-could-be-the-luxury-accessory-that-filipino-designers-can-truly-rule/" },
        { id: "adidas-x-bayongciaga-woven-bags-spotligh", category: "bags", tag: "Collaboration", date: "Mar 12, 2026",
          featured: false, home: true,
          title: "Adidas x Bayongciaga woven bags spotlight Filipino craftsmanship",
          text: "The traditional bayong gets a sporty twist: a limited run of woven bags with Adidas’ three stripes, made with local label Bayongciaga for Women’s Month.",
          tagFil: "Kolaborasyon",
          titleFil: "Itinatampok ng habing bag ng Adidas x Bayongciaga ang husay ng mga Pilipino",
          textFil: "Naging sporty ang tradisyonal na bayong: limitadong labas ng mga habing bag na may tatlong guhit ng Adidas, gawa kasama ang lokal na brand na Bayongciaga para sa Buwan ng Kababaihan.",
          image: "https://d2nnykqiaju69u.cloudfront.net/pslife_photos/Gretchen/649008507_1328607682633970_1962717733377634999_n.jpg",
          source: "PhilSTAR Life",
          link: "https://philstarlife.com/style/599260-adidas-woven-bayong-bags" },
        { id: "pangasinan-buri-bags-head-to-filipino-fa", category: "makers", tag: "Maker story", date: "Sep 2, 2026",
          featured: false, home: false,
          title: "Pangasinan buri bags head to Filipino Fashion Week in New York",
          text: "Precious Cayaon’s Kawayan Nature EcoFriendly Products makes bags from buri palm and other native materials, now bound for FashionPhilippines New York 2026.",
          tagFil: "Kuwento ng manlilikha",
          titleFil: "Mga buri bag ng Pangasinan, dadalhin sa Filipino Fashion Week sa New York",
          textFil: "Gumagawa ng bag mula sa buri at iba pang katutubong materyales ang Kawayan Nature EcoFriendly Products ni Precious Cayaon, na dadalhin na ngayon sa FashionPhilippines New York 2026.",
          image: "https://newsinfo.inquirer.net/files/2026/09/1000025685-e1788308665395.jpg",
          source: "Philippine Daily Inquirer",
          link: "https://newsinfo.inquirer.net/2297318/pangasinan-buri-bags-headed-for-new-york-filipino-fashion-week" },
        { id: "tampipi-and-bayong-make-a-comeback-from", category: "bags", tag: "Runway", date: "Oct 9, 2025",
          featured: false, home: false,
          title: "Tampipi and bayong make a comeback, from Milan to Manila",
          text: "Bags that look like the Filipino tampipi and bayong showed up at Milan and Paris Fashion Weeks and at the Ternocon: Palaro show in Manila.",
          tagFil: "Runway",
          titleFil: "Nagbabalik ang tampipi at bayong, mula Milan hanggang Maynila",
          textFil: "Lumabas sa Milan at Paris Fashion Week at sa Ternocon: Palaro sa Maynila ang mga bag na kahawig ng Pilipinong tampipi at bayong.",
          image: "https://images.assettype.com/tribune/2025-10-09/tlkndnm1/8.jpg?w=900&auto=format&q=70&rect=0%2C430%2C8256%2C4644&h=506&fit=crop",
          source: "Daily Tribune",
          link: "https://tribune.net.ph/2025/10/09/tampipi-bayong-making-a-comeback" },
        { id: "wemenweave-breaks-gender-stereotypes-in", category: "makers", tag: "Weaver story", date: "Sep 27, 2026",
          featured: false, home: false,
          title: "#WeMenWeave breaks gender stereotypes in local weaving",
          text: "A DOST-PTRI campaign spotlights men at the loom, like Abra weaver Norman Humpay Venus, who weaves Kantarines and Binakol.",
          tagFil: "Kuwento ng manghahabi",
          titleFil: "Binabasag ng #WeMenWeave ang stereotype sa kasarian sa lokal na paghahabi",
          textFil: "Itinatampok ng kampanya ng DOST-PTRI ang mga lalaking manghahabi, tulad ni Norman Humpay Venus ng Abra, na naghahabi ng Kantarines at Binakol.",
          image: "https://www.manilatimes.net/manilatimes/uploads/images/2026/09/27/1235077.jpg",
          source: "The Manila Times",
          link: "https://www.manilatimes.net/2026/09/27/tmt-newswire/wemenweave-breaks-gender-stereotypes-in-local-weaving/2433611" },
        { id: "ikat-takes-center-stage-at-the-handloom", category: "weaving", tag: "Festival", date: "Nov 25, 2026",
          featured: false, home: false,
          title: "Ikat takes center stage at the Handloom Weaving Festival in GenSan",
          text: "The Philippine Handloom Weaving Festival in General Santos City featured the Ikat tie-dye technique and products from 40 weaving enterprises.",
          tagFil: "Pista",
          titleFil: "Bida ang Ikat sa Handloom Weaving Festival sa GenSan",
          textFil: "Itinampok ng Philippine Handloom Weaving Festival sa General Santos City ang pamamaraang Ikat at mga produkto mula sa 40 negosyo ng paghahabi.",
          image: "https://images.gmanews.tv/webpics/2026/11/ikat_2026_11_25_17_38_46.jpg",
          source: "GMA News",
          link: "https://www.gmanetwork.com/news/lifestyle/artandculture/1010760/textile-craft-ikat-featured-at-handloom-weaving-festival-in-gensan/story/" },
        { id: "philippine-handlooms-weave-their-way-int", category: "textiles", tag: "Innovation", date: "Oct 4, 2026",
          featured: false, home: false,
          title: "Philippine handlooms weave their way into the digital age",
          text: "DOST is preparing a digital product passport for handwoven textiles to meet EU rules and protect weavers from counterfeits.",
          tagFil: "Inobasyon",
          titleFil: "Pumapasok sa digital na panahon ang mga habihang Pilipino",
          textFil: "Naghahanda ang DOST ng digital product passport para sa mga habing tela upang sumunod sa patakaran ng EU at maprotektahan ang mga manghahabi laban sa pekeng produkto.",
          image: "https://media.philstar.com/photos/2026/10/03/6-1_2026-10-03_18-54-20.jpg",
          source: "The Philippine Star",
          link: "https://www.philstar.com/business/2026/10/04/2560709/philippines-handlooms-weave-their-way-digital-age" },
        { id: "likhang-habi-fair-brings-100-textile-mak", category: "makers", tag: "Market fair", date: "Sep 21, 2026",
          featured: false, home: false,
          title: "Likhang HABI fair brings 100 textile makers to Makati",
          text: "HABI: The Philippine Textile Council’s 16th market fair gathered weavers and designers selling inabel, suksok, t’nalak, abaca and piña.",
          tagFil: "Perya ng pamilihan",
          titleFil: "Dinala ng Likhang HABI fair ang 100 gumagawa ng tela sa Makati",
          textFil: "Tinipon ng ika-16 na market fair ng HABI: The Philippine Textile Council ang mga manghahabi at designer na nagbebenta ng inabel, suksok, t’nalak, abaka at piña.",
          image: "https://context.ph/wp-content/uploads/2026/09/IMG_2820.jpeg",
          source: "Context.ph",
          link: "https://context.ph/2026/09/21/likhang-habi-fair-to-bring-100-textile-msmes-to-makati/" },
        { id: "aklan-pi-a-handloom-weaving-is-on-unesco", category: "weaving", tag: "Heritage", date: "Inscribed 2023",
          featured: false, home: false,
          title: "Aklan piña handloom weaving is on UNESCO’s heritage list",
          text: "UNESCO lists the weaving of pineapple-leaf fiber on the handloom in Aklan as Intangible Cultural Heritage of Humanity, a skill passed down mostly within families.",
          tagFil: "Pamana",
          titleFil: "Nasa listahan ng pamana ng UNESCO ang paghahabi ng piña sa Aklan",
          textFil: "Kinikilala ng UNESCO ang paghahabi ng hibla ng dahon ng pinya sa habihan sa Aklan bilang Intangible Cultural Heritage of Humanity, isang kasanayang ipinapasa karamihan sa loob ng pamilya.",
          image: "https://img.youtube.com/vi/3tnyh9sN7bI/0.jpg",
          source: "UNESCO",
          link: "https://ich.unesco.org/en/RL/aklan-pina-handloom-weaving-01564" }
    ];

    const POSTS_KEY = 'habinatin-posts';
    const CATEGORIES = ['bags', 'weaving', 'textiles', 'makers'];

    function complete(post) {
        return {
            id: post.id,
            category: CATEGORIES.indexOf(post.category) >= 0 ? post.category : 'bags',
            tag: post.tag || 'Story',
            date: post.date || '',
            featured: !!post.featured,
            home: !!post.home,
            title: post.title || 'Untitled story',
            text: post.text || '',
            titleFil: post.titleFil || '',
            textFil: post.textFil || '',
            tagFil: post.tagFil || '',
            image: post.image || 'HabiNatinBg.png',
            source: post.source || 'HabiNatin',
            link: post.link || 'blog.html'
        };
    }

    window.HabiPosts = {
        CATEGORIES: CATEGORIES,
        all: function () {
            let saved = null;
            try { saved = JSON.parse(localStorage.getItem(POSTS_KEY)); } catch (e) {}
            return (Array.isArray(saved) ? saved : JSON.parse(JSON.stringify(DEFAULT_POSTS))).map(complete);
        },
        save: function (list) {
            try { localStorage.setItem(POSTS_KEY, JSON.stringify(list.map(complete))); return true; } catch (e) { return false; }
        },
        reset: function () {
            try { localStorage.removeItem(POSTS_KEY); } catch (e) {}
        },
        makeId: function (title, list) {
            const base = String(title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'post';
            let id = base, n = 2;
            while (list.some(function (p) { return p.id === id; })) { id = base + '-' + n++; }
            return id;
        }
    };
})();
