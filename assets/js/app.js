/* =========================================================
   Advocate website – static (GitHub Pages friendly)
   Content lives in data/site.json, data/posts.json, data/gallery.json
   and is edited from admin.html
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- UI text (English / Hindi) ---------------- */
  var UI = {
    en: {
      home: 'Home', about: 'About', practice: 'Practice Areas', team: 'Our Team', updates: 'Updates', gallery: 'Gallery', contact: 'Contact',
      contactBtn: 'Contact the Chamber', latest: 'Latest Updates', yearsPractice: 'Years of practice', associates: 'Associate advocates',
      areas: 'Areas of practice', since: 'Practising since', aboutEyebrow: 'About', readProfile: 'Read full profile',
      whatWeHandle: 'What we handle', viewAllAreas: 'View all practice areas', theChamber: 'The chamber', publicLife: 'Public life & news',
      seeAll: 'See all updates', moments: 'Moments', openGallery: 'Open full gallery', needHelp: 'Need to discuss a legal matter?',
      needHelpSub: 'Visit the chamber or call / WhatsApp to fix a time.', call: 'Call', sendMsg: 'Send a message',
      quickLinks: 'Quick Links', chamber: 'Chamber', visitors: 'Visitors', totalVisits: 'Total visits',
      rights: 'All rights reserved.', infoOnly: 'This website is for information only and is not an advertisement or solicitation.',
      disclaimer: 'Disclaimer', disclaimerPrivacy: 'Disclaimer & Privacy', profile: 'Profile', practisingAt: 'Practising at',
      experience: 'Experience', politicalRole: 'Public role', eduEnrol: 'Education & Enrolment', memberships: 'Memberships',
      journey: 'Journey', milestones: 'Milestones', beyond: 'Beyond the courtroom', publicSocial: 'Public & Social Life',
      politicalActs: 'Political activities', socialWork: 'Social work', practiceSub: 'Matters regularly handled at the courts of Singrauli.',
      practiceNote: 'The above is a general description of areas of practice and is not a solicitation of work. Every matter depends on its own facts; please consult in person for advice.',
      headChamber: 'Head of Chamber', fullProfile: 'Full profile →', teamSub: 'The advocates of the chamber',
      updatesTitle: 'Updates & Activities', updatesSub: 'News, public-life activities, social work and legal awareness.',
      all: 'All', search: 'Search updates…', noUpdates: 'Updates will appear here soon.', readMore: 'Read more →',
      allUpdates: '← All updates', photos: 'Photos', videos: 'Videos', photosVideos: 'Photos & Videos', share: 'Share:', copyLink: 'Copy link', copied: 'Link copied ✓',
      moreIn: 'More in', notFound: 'Post not found.', galleryTitle: 'Photo & Video Gallery', gallerySub: 'Moments from public life, social work and events.',
      noGallery: 'Photos and videos will appear here soon.', contactSub: 'Visit the chamber, call, or send a message.',
      address: 'Chamber address', phone: 'Phone', whatsapp: 'WhatsApp', email: 'Email', timings: 'Timings', msgWhatsApp: 'Message on WhatsApp',
      yourName: 'Your name *', yourPhone: 'Your phone *', subject: 'Subject', message: 'Message *',
      formNote: 'Please do not share confidential case details here. Sending a message does not create a lawyer–client relationship.',
      sendWA: 'Send on WhatsApp', sendEmail: 'Send by Email', fillRequired: 'Please fill in your name, phone and message.',
      fbTitle: 'On Facebook', fbFollow: 'Follow on Facebook', views: 'views', loading: 'Loading…',
      agree: 'I Agree', leave: 'Leave site', menu: 'Menu',
      year: 'year', years: 'years', month: 'month', months: 'months',
      cats: { political: 'Political Activities', social: 'Social Work', legal: 'Legal Awareness', news: 'News & Events' },
      discTitle: 'Disclaimer',
      discIntro: 'The Bar Council of India does not permit advocates to solicit work or advertise. By clicking “I Agree”, you confirm that:',
      disc: [
        'You are visiting this website on your own initiative to learn about the advocate and the chamber.',
        'There has been no advertisement, invitation or inducement of any kind from us.',
        'The content here is for general information only and is not legal advice. Using this website does not create a lawyer–client relationship.',
        'Posts about political and social activities show public-life work and are not related to any legal service.'
      ],
      privacyTitle: 'Privacy',
      privacy: [
        'This website does not store any personal data. The contact form opens WhatsApp or your email app; nothing is saved on this website.',
        'The visitor counter (GoatCounter) counts visits without cookies and without storing personal identity. Embedded YouTube videos, Facebook posts and Google Maps are provided by those services under their own privacy policies.'
      ]
    },
    hi: {
      home: 'होम', about: 'परिचय', practice: 'कार्य क्षेत्र', team: 'हमारी टीम', updates: 'अपडेट', gallery: 'गैलरी', contact: 'संपर्क',
      contactBtn: 'चैंबर से संपर्क करें', latest: 'नवीनतम अपडेट', yearsPractice: 'वर्षों का अनुभव', associates: 'सहयोगी अधिवक्ता',
      areas: 'कार्य क्षेत्र', since: 'वकालत प्रारंभ', aboutEyebrow: 'परिचय', readProfile: 'पूरा परिचय पढ़ें',
      whatWeHandle: 'हम किन मामलों में कार्य करते हैं', viewAllAreas: 'सभी कार्य क्षेत्र देखें', theChamber: 'चैंबर', publicLife: 'सार्वजनिक जीवन एवं समाचार',
      seeAll: 'सभी अपडेट देखें', moments: 'झलकियाँ', openGallery: 'पूरी गैलरी देखें', needHelp: 'किसी कानूनी विषय पर चर्चा करनी है?',
      needHelpSub: 'चैंबर पधारें या समय लेने के लिए कॉल / व्हाट्सऐप करें।', call: 'कॉल करें', sendMsg: 'संदेश भेजें',
      quickLinks: 'त्वरित लिंक', chamber: 'चैंबर', visitors: 'आगंतुक', totalVisits: 'कुल विज़िट',
      rights: 'सर्वाधिकार सुरक्षित।', infoOnly: 'यह वेबसाइट केवल जानकारी हेतु है, यह कोई विज्ञापन या आग्रह नहीं है।',
      disclaimer: 'अस्वीकरण', disclaimerPrivacy: 'अस्वीकरण एवं गोपनीयता', profile: 'प्रोफ़ाइल', practisingAt: 'वकालत',
      experience: 'अनुभव', politicalRole: 'सार्वजनिक दायित्व', eduEnrol: 'शिक्षा एवं पंजीयन', memberships: 'सदस्यता',
      journey: 'यात्रा', milestones: 'प्रमुख पड़ाव', beyond: 'न्यायालय से आगे', publicSocial: 'सार्वजनिक एवं सामाजिक जीवन',
      politicalActs: 'राजनीतिक गतिविधियाँ', socialWork: 'सामाजिक कार्य', practiceSub: 'सिंगरौली के न्यायालयों में नियमित रूप से देखे जाने वाले मामले।',
      practiceNote: 'उपरोक्त केवल कार्य क्षेत्रों का सामान्य विवरण है, यह कार्य हेतु आग्रह नहीं है। हर मामला उसके तथ्यों पर निर्भर करता है; सलाह हेतु व्यक्तिगत रूप से मिलें।',
      headChamber: 'चैंबर प्रमुख', fullProfile: 'पूरा परिचय →', teamSub: 'चैंबर के अधिवक्ता',
      updatesTitle: 'अपडेट एवं गतिविधियाँ', updatesSub: 'समाचार, सार्वजनिक जीवन, सामाजिक कार्य एवं विधिक जागरूकता।',
      all: 'सभी', search: 'अपडेट खोजें…', noUpdates: 'अपडेट जल्द ही यहाँ दिखेंगे।', readMore: 'आगे पढ़ें →',
      allUpdates: '← सभी अपडेट', photos: 'फोटो', videos: 'वीडियो', photosVideos: 'फोटो एवं वीडियो', share: 'साझा करें:', copyLink: 'लिंक कॉपी करें', copied: 'लिंक कॉपी हो गया ✓',
      moreIn: 'और देखें –', notFound: 'पोस्ट नहीं मिली।', galleryTitle: 'फोटो एवं वीडियो गैलरी', gallerySub: 'सार्वजनिक जीवन, सामाजिक कार्य एवं कार्यक्रमों की झलकियाँ।',
      noGallery: 'फोटो और वीडियो जल्द ही यहाँ दिखेंगे।', contactSub: 'चैंबर पधारें, कॉल करें या संदेश भेजें।',
      address: 'चैंबर का पता', phone: 'फोन', whatsapp: 'व्हाट्सऐप', email: 'ईमेल', timings: 'समय', msgWhatsApp: 'व्हाट्सऐप पर संदेश भेजें',
      yourName: 'आपका नाम *', yourPhone: 'आपका फोन *', subject: 'विषय', message: 'संदेश *',
      formNote: 'कृपया यहाँ मामले की गोपनीय जानकारी साझा न करें। संदेश भेजने से अधिवक्ता–मुवक्किल संबंध स्थापित नहीं होता।',
      sendWA: 'व्हाट्सऐप पर भेजें', sendEmail: 'ईमेल से भेजें', fillRequired: 'कृपया अपना नाम, फोन और संदेश भरें।',
      fbTitle: 'फेसबुक पर', fbFollow: 'फेसबुक पर फॉलो करें', views: 'बार देखा गया', loading: 'लोड हो रहा है…',
      agree: 'मैं सहमत हूँ', leave: 'साइट छोड़ें', menu: 'मेनू',
      year: 'वर्ष', years: 'वर्ष', month: 'माह', months: 'माह',
      cats: { political: 'राजनीतिक गतिविधियाँ', social: 'सामाजिक कार्य', legal: 'विधिक जागरूकता', news: 'समाचार एवं कार्यक्रम' },
      discTitle: 'अस्वीकरण',
      discIntro: 'भारतीय विधिज्ञ परिषद (बार काउंसिल ऑफ इंडिया) के नियमों के अनुसार अधिवक्ता विज्ञापन या कार्य हेतु आग्रह नहीं कर सकते। “मैं सहमत हूँ” पर क्लिक करके आप पुष्टि करते हैं कि:',
      disc: [
        'आप स्वयं की इच्छा से अधिवक्ता एवं चैंबर के बारे में जानकारी लेने हेतु यह वेबसाइट देख रहे हैं।',
        'हमारी ओर से किसी प्रकार का विज्ञापन, आमंत्रण या प्रलोभन नहीं दिया गया है।',
        'यहाँ दी गई सामग्री केवल सामान्य जानकारी है, कानूनी सलाह नहीं। इस वेबसाइट के उपयोग से अधिवक्ता–मुवक्किल संबंध नहीं बनता।',
        'राजनीतिक एवं सामाजिक गतिविधियों से जुड़ी पोस्ट सार्वजनिक जीवन से संबंधित हैं, किसी विधिक सेवा से नहीं।'
      ],
      privacyTitle: 'गोपनीयता',
      privacy: [
        'यह वेबसाइट कोई व्यक्तिगत जानकारी संग्रहित नहीं करती। संपर्क फॉर्म व्हाट्सऐप या आपका ईमेल ऐप खोलता है; वेबसाइट पर कुछ भी सेव नहीं होता।',
        'आगंतुक काउंटर (GoatCounter) बिना कुकी और बिना व्यक्तिगत पहचान के विज़िट गिनता है। यूट्यूब, फेसबुक एवं गूगल मैप्स की सामग्री उनकी अपनी गोपनीयता नीतियों के अधीन है।'
      ]
    }
  };

  /* ---------------- language ---------------- */
  function detectLang() {
    var saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) {}
    if (saved === 'en' || saved === 'hi') return saved;
    var langs = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < langs.length; i++) {
      var l = String(langs[i]).toLowerCase();
      if (l.indexOf('hi') === 0) return 'hi';
      if (l.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }
  var LANG = detectLang();
  var T = function (k) { return UI[LANG][k] !== undefined ? UI[LANG][k] : UI.en[k]; };
  /** pick the right language from {en, hi} objects (falls back to the other language) */
  function L(v) {
    if (v === null || v === undefined) return '';
    if (typeof v === 'string') return v;
    return v[LANG] || v.en || v.hi || '';
  }

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function nl2br(s) { return esc(s).replace(/\n/g, '<br>'); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function qs(name) { return new URLSearchParams(location.search).get(name) || ''; }
  function digits(s) { return String(s || '').replace(/[^0-9+]/g, ''); }
  function cut(s, n) { s = String(s || '').replace(/\*\*|##/g, '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n).trim() + '…' : s; }
  function fmtDate(d) {
    if (!d) return '';
    var dt = new Date(d + 'T00:00:00');
    if (isNaN(dt)) return d;
    return dt.toLocaleDateString(LANG === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function lines(v) { return L(v).split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
  function pairs(v) { return lines(v).map(function (l) { var i = l.indexOf('|'); return i < 0 ? [l, ''] : [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }); }

  /** Experience from "YYYY-MM" until the current month, e.g. "23 years 2 months" */
  function experience(since) {
    var p = String(since || '2003-10').split('-');
    var start = new Date(+p[0], (+p[1] || 1) - 1, 1);
    var now = new Date();
    var m = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    if (m < 0) m = 0;
    return { years: Math.floor(m / 12), months: m % 12 };
  }
  function expText(since) {
    var e = experience(since);
    var s = e.years + ' ' + (e.years === 1 ? T('year') : T('years'));
    if (e.months) s += ' ' + e.months + ' ' + (e.months === 1 ? T('month') : T('months'));
    return s;
  }

  /** Plain text -> safe HTML. Blank line = paragraph, **bold**, "## " heading, links. */
  function formatContent(t) {
    var h = esc(String(t || '').trim());
    h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
    return h.split(/\n\s*\n/).map(function (p) {
      p = p.trim();
      if (!p) return '';
      if (p.indexOf('## ') === 0) return '<h3>' + p.slice(3) + '</h3>';
      return '<p>' + p.replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }

  function ytThumb(id) { return 'https://img.youtube.com/vi/' + encodeURIComponent(id) + '/hqdefault.jpg'; }
  function fbEmbed(url, w) {
    var isVideo = /\/videos?\/|\/reel\/|watch/.test(url);
    var base = isVideo ? 'https://www.facebook.com/plugins/video.php' : 'https://www.facebook.com/plugins/post.php';
    return base + '?href=' + encodeURIComponent(url) + '&show_text=true&width=' + (w || 500);
  }
  function postCover(p) {
    if (p.cover) return p.cover;
    var m = (p.media || []);
    for (var i = 0; i < m.length; i++) {
      if (m[i].type === 'image') return m[i].src;
      if (m[i].type === 'youtube') return ytThumb(m[i].id);
    }
    return '';
  }

  /* ---------------- icons ---------------- */
  var ICONS = {
    scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0L5 7zm14 0-3 7a3.5 3.5 0 0 0 6 0l-3-7zM12 3l-1.5 2h3L12 3z"/>',
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    doc: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h8"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2A5 5 0 0 1 21.5 19"/>',
    gavel: '<path d="M14 4l6 6M11 7l6 6M12.5 5.5l-5 5 4 4 5-5M9.5 12.5 3 19l2 2 6.5-6.5M4 22h10"/>',
    land: '<path d="M3 20h18M5 20V10l7-5 7 5v10M9 20v-6h6v6"/>',
    money: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
    heart: '<path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
    car: '<path d="M5 17h14M3 13l2-6h14l2 6v4H3z"/><circle cx="7.5" cy="17" r="1.8"/><circle cx="16.5" cy="17" r="1.8"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z" fill="currentColor"/>',
    wa: '<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6L3 21z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 1c-1-.4-2.6-2-3-3l1-1-1-2L9 8.5z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
    fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
  };
  function icon(n) {
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || ICONS.scale) + '</svg>';
  }

  /* ---------------- data loading ---------------- */
  function getJSON(path) {
    // bust the GitHub Pages cache so new posts appear quickly
    return fetch(path + '?t=' + Math.floor(Date.now() / 60000), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(path); return r.json(); });
  }
  var S = {}, POSTS = [], GALLERY = [];

  function publishedPosts() {
    return POSTS.filter(function (p) { return !p.draft; })
      .sort(function (a, b) { return (b.date || '').localeCompare(a.date || '') || (b.id || '').localeCompare(a.id || ''); });
  }
  function allMedia() {
    var out = [];
    publishedPosts().forEach(function (p) {
      (p.media || []).forEach(function (m) { out.push({ m: m, cat: p.category, caption: L(m.caption) || L(p.title), date: p.date, post: p.id }); });
    });
    GALLERY.forEach(function (g) { out.push({ m: g, cat: g.category || 'news', caption: L(g.caption), date: g.date || '' }); });
    return out.sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
  }

  /* ---------------- layout ---------------- */
  var NAV = [['home', 'index.html'], ['about', 'about.html'], ['practice', 'practice.html'], ['team', 'team.html'], ['updates', 'updates.html'], ['gallery', 'gallery.html'], ['contact', 'contact.html']];

  function avatar(photo, name, cls) {
    if (photo) return '<img class="' + cls + '" loading="lazy" src="' + esc(photo) + '" alt="' + esc(name) + '">';
    var clean = String(name || '').replace(/^(adv\.?|advocate|अधिवक्ता)\s*/i, '').trim();
    return '<div class="' + cls + ' avatar-ph"><span>' + esc(clean.charAt(0) || 'A') + '</span></div>';
  }

  function renderHeader(active) {
    var nav = NAV.map(function (n) {
      return '<a href="' + n[1] + '" class="' + (active === n[0] ? 'active' : '') + '">' + esc(T(n[0])) + '</a>';
    }).join('');
    var other = LANG === 'en' ? 'hi' : 'en';
    var langBtn = '<button class="lang-toggle" type="button" data-lang="' + other + '" aria-label="Change language">' + icon('globe') +
      '<span class="' + (LANG === 'en' ? 'on' : '') + '">EN</span><span class="sep">|</span><span class="' + (LANG === 'hi' ? 'on' : '') + '">हिंदी</span></button>';
    return '<div class="topbar"><div class="wrap">' +
      '<span class="tb-loc">' + icon('pin') + ' ' + esc(L(S.court)) + '</span>' +
      '<span class="tb-right"><a href="tel:' + esc(digits(S.phone)) + '">' + icon('phone') + ' ' + esc(S.phone) + '</a>' +
      '<a class="tb-mail" href="mailto:' + esc(S.email) + '">' + icon('mail') + ' ' + esc(S.email) + '</a></span></div></div>' +
      '<header class="site-header"><div class="wrap nav-wrap">' +
      '<a class="brand" href="index.html"><span class="brand-mark">' + icon('scale') + '</span>' +
      '<span><strong>' + esc(L(S.name)) + '</strong><small>' + esc(L(S.designation)) + '</small></span></a>' +
      '<div class="nav-right"><nav class="main-nav">' + nav + '</nav>' + langBtn +
      '<button class="nav-toggle" type="button" aria-label="' + esc(T('menu')) + '"><span></span><span></span><span></span></button></div>' +
      '</div></header>';
  }

  function renderFooter() {
    var social = [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['youtube', 'YouTube'], ['twitter', 'X / Twitter']];
    var soc = social.filter(function (s) { return S[s[0]]; }).map(function (s) {
      return '<a href="' + esc(S[s[0]]) + '" target="_blank" rel="noopener">' + s[1] + '</a>';
    }).join('');
    var counter = (S.show_counter && S.goatcounter) ?
      '<div><h4>' + esc(T('visitors')) + '</h4><div class="counter"><div><strong id="visitCount">…</strong><span>' + esc(T('totalVisits')) + '</span></div></div></div>' : '';
    var wa = String(S.whatsapp || '').replace(/\D/g, '');
    return '<footer class="site-footer"><div class="wrap footer-grid' + (counter ? '' : ' no-counter') + '">' +
      '<div><div class="brand light"><span class="brand-mark">' + icon('scale') + '</span><span><strong>' + esc(L(S.name)) + '</strong><small>' + esc(L(S.political_role)) + '</small></span></div>' +
      '<p class="muted">' + esc(L(S.designation)) + '</p><div class="socials">' + soc + '</div></div>' +
      '<div><h4>' + esc(T('quickLinks')) + '</h4><ul class="flinks">' +
      ['about', 'practice', 'updates', 'gallery'].map(function (k) { var n = NAV.filter(function (x) { return x[0] === k; })[0]; return '<li><a href="' + n[1] + '">' + esc(T(k)) + '</a></li>'; }).join('') +
      '<li><a href="disclaimer.html">' + esc(T('disclaimerPrivacy')) + '</a></li></ul></div>' +
      '<div><h4>' + esc(T('chamber')) + '</h4><p class="muted">' + nl2br(L(S.address)) + '</p>' +
      '<p class="muted"><a href="tel:' + esc(digits(S.phone)) + '">' + esc(S.phone) + '</a><br><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a></p></div>' +
      counter + '</div>' +
      '<div class="footer-bottom"><div class="wrap"><span>© ' + new Date().getFullYear() + ' ' + esc(L(S.name)) + '. ' + esc(T('rights')) + '</span>' +
      '<span>' + esc(T('infoOnly')) + ' <a href="disclaimer.html">' + esc(T('disclaimer')) + '</a></span></div></div></footer>' +
      (wa ? '<a class="wa-float" href="https://wa.me/' + wa + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + icon('wa') + '</a>' : '') +
      '<div id="disclaimer" class="modal" hidden><div class="modal-box"><h3>' + icon('scale') + ' ' + esc(T('discTitle')) + '</h3><p>' + esc(T('discIntro')) + '</p><ul>' +
      T('disc').map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul><div class="modal-actions">' +
      '<button class="lang-toggle small" type="button" data-lang="' + (LANG === 'en' ? 'hi' : 'en') + '">' + (LANG === 'en' ? 'हिंदी में पढ़ें' : 'Read in English') + '</button>' +
      '<button class="btn btn-gold" id="agreeBtn" type="button">' + esc(T('agree')) + '</button>' +
      '<a class="btn btn-ghost-dark" href="https://www.google.com">' + esc(T('leave')) + '</a></div></div></div>' +
      '<div id="lightbox" class="lightbox" hidden><button class="lb-close" aria-label="Close">×</button><button class="lb-prev" aria-label="Previous">‹</button><img alt=""><button class="lb-next" aria-label="Next">›</button><p class="lb-cap"></p></div>';
  }

  function postCard(p) {
    var cover = postCover(p);
    var img = cover ? '<img loading="lazy" src="' + esc(cover) + '" alt="' + esc(L(p.title)) + '">' : '<div class="card-ph">' + icon('scale') + '</div>';
    var href = 'post.html?id=' + encodeURIComponent(p.id);
    return '<article class="card post-card"><a href="' + href + '" class="card-img">' + img +
      '<span class="tag tag-' + esc(p.category) + '">' + esc(T('cats')[p.category] || p.category) + '</span></a>' +
      '<div class="card-body"><div class="meta">' + icon('cal') + ' ' + esc(fmtDate(p.date)) + '</div>' +
      '<h3><a href="' + href + '">' + esc(L(p.title)) + '</a></h3><p>' + esc(cut(L(p.body), 120)) + '</p>' +
      '<a class="more" href="' + href + '">' + esc(T('readMore')) + '</a></div></article>';
  }

  function mediaTile(x, i) {
    var m = x.m, cap = esc(x.caption || '');
    var capHtml = cap ? '<span class="g-cap">' + cap + '</span>' : '';
    if (m.type === 'image') return '<a class="g-item" href="' + esc(m.src) + '" data-lightbox data-caption="' + cap + '"><img loading="lazy" src="' + esc(m.src) + '" alt="' + cap + '">' + capHtml + '</a>';
    if (m.type === 'youtube') return '<a class="g-item is-video" href="https://www.youtube.com/watch?v=' + esc(m.id) + '" target="_blank" rel="noopener"><img loading="lazy" src="' + ytThumb(m.id) + '" alt="' + cap + '">' + icon('play') + capHtml + '</a>';
    if (m.type === 'video') return '<div class="g-item g-video"><video src="' + esc(m.src) + '" controls preload="metadata" playsinline></video></div>';
    if (m.type === 'facebook') return '<a class="g-item g-fb" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + icon('fb') + '<span>' + (cap || 'Facebook') + '</span></a>';
    return '';
  }

  function fbFeed(height) {
    if (!S.facebook) return '';
    var src = 'https://www.facebook.com/plugins/page.php?href=' + encodeURIComponent(S.facebook) +
      '&tabs=timeline&width=500&height=' + (height || 640) + '&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=false&locale=' + (LANG === 'hi' ? 'hi_IN' : 'en_GB');
    return '<div class="fb-box card"><iframe title="Facebook" src="' + src + '" width="500" height="' + (height || 640) + '" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen loading="lazy" allow="clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>' +
      '<a class="btn btn-navy fb-follow" href="' + esc(S.facebook) + '" target="_blank" rel="noopener">' + icon('fb') + ' ' + esc(T('fbFollow')) + '</a></div>';
  }

  /* ---------------- pages ---------------- */
  var PAGES = {};

  PAGES.home = function () {
    var posts = publishedPosts().slice(0, 3);
    var media = allMedia().filter(function (x) { return x.m.type === 'image' || x.m.type === 'youtube'; }).slice(0, 8);
    var areas = S.practice_areas || [];
    var e = experience(S.practice_since);
    var bioParas = L(S.bio).split(/\n\s*\n/).slice(0, 2).join('\n\n');
    var h = '';
    h += '<section class="hero"><div class="wrap hero-grid"><div class="hero-text">' +
      '<span class="eyebrow">' + esc(L(S.court)) + '</span><h1>' + esc(L(S.name)) + '</h1>' +
      '<p class="hero-role">' + esc(L(S.designation)) + '</p>' +
      (S.political_role ? '<p class="hero-pol">' + icon('flag') + ' ' + esc(L(S.political_role)) + '</p>' : '') +
      '<p class="hero-tag">' + esc(L(S.tagline)) + '</p><div class="hero-actions">' +
      '<a class="btn btn-gold" href="contact.html">' + esc(T('contactBtn')) + '</a><a class="btn btn-ghost" href="updates.html">' + esc(T('latest')) + '</a></div></div>' +
      '<div class="hero-photo">' + avatar(S.lead_photo, L(S.name), 'hero-avatar') + '</div></div></section>';
    h += '<section class="stats-strip"><div class="wrap stats">' +
      '<div><strong>' + e.years + '+</strong><span>' + esc(T('yearsPractice')) + '</span></div>' +
      '<div><strong>' + (S.team || []).length + '</strong><span>' + esc(T('associates')) + '</span></div>' +
      '<div><strong>' + areas.length + '</strong><span>' + esc(T('areas')) + '</span></div>' +
      '<div><strong>' + esc(String(S.practice_since || '').slice(0, 4)) + '</strong><span>' + esc(T('since')) + '</span></div></div></section>';
    h += '<section class="section"><div class="wrap about-grid"><div class="about-img">' + avatar(S.lead_photo, L(S.name), 'about-avatar') +
      '<div class="exp-badge"><strong>' + e.years + '+</strong><span>' + esc(T('years')) + '</span></div></div><div>' +
      '<span class="eyebrow dark">' + esc(T('aboutEyebrow')) + '</span><h2>' + esc(L(S.name)) + '</h2>' + formatContent(bioParas) +
      '<a class="btn btn-navy" href="about.html">' + esc(T('readProfile')) + '</a></div></div></section>';
    h += '<section class="section alt"><div class="wrap"><div class="sec-head"><span class="eyebrow dark">' + esc(T('whatWeHandle')) + '</span><h2>' + esc(T('practice')) + '</h2></div><div class="grid-3">' +
      areas.slice(0, 6).map(areaCard).join('') + '</div><p class="center"><a class="btn btn-navy" href="practice.html">' + esc(T('viewAllAreas')) + '</a></p></div></section>';
    h += '<section class="section"><div class="wrap"><div class="sec-head"><span class="eyebrow dark">' + esc(T('theChamber')) + '</span><h2>' + esc(T('team')) + '</h2></div><div class="grid-4">' +
      (S.team || []).map(teamCard).join('') + '</div></div></section>';
    h += '<section class="section alt"><div class="wrap"><div class="sec-head"><span class="eyebrow dark">' + esc(T('publicLife')) + '</span><h2>' + esc(T('latest')) + '</h2></div>';
    if (posts.length) h += '<div class="grid-3">' + posts.map(postCard).join('') + '</div><p class="center"><a class="btn btn-navy" href="updates.html">' + esc(T('seeAll')) + '</a></p>';
    else if (S.facebook) h += '<div class="fb-center">' + fbFeed(560) + '</div>';
    else h += '<p class="empty">' + esc(T('noUpdates')) + '</p>';
    h += '</div></section>';
    if (media.length) h += '<section class="section"><div class="wrap"><div class="sec-head"><span class="eyebrow dark">' + esc(T('moments')) + '</span><h2>' + esc(T('gallery')) + '</h2></div><div class="gallery-grid">' +
      media.map(mediaTile).join('') + '</div><p class="center"><a class="btn btn-navy" href="gallery.html">' + esc(T('openGallery')) + '</a></p></div></section>';
    h += ctaBlock();
    return h;
  };

  function ctaBlock() {
    return '<section class="cta"><div class="wrap cta-inner"><div><h2>' + esc(T('needHelp')) + '</h2><p>' + esc(T('needHelpSub')) + '</p></div>' +
      '<div class="cta-actions"><a class="btn btn-gold" href="tel:' + esc(digits(S.phone)) + '">' + icon('phone') + ' ' + esc(T('call')) + '</a>' +
      '<a class="btn btn-ghost" href="contact.html">' + esc(T('sendMsg')) + '</a></div></div></section>';
  }
  function areaCard(a) {
    return '<div class="card area-card"><div class="area-ic">' + icon(a.icon) + '</div><h3>' + esc(L(a.title)) + '</h3><p>' + esc(L(a.desc)) + '</p></div>';
  }
  function teamCard(m) {
    return '<div class="card team-card">' + avatar(m.photo, L(m.name), 'team-photo') + '<div class="team-info"><h3>' + esc(L(m.name)) + '</h3><p class="role">' + esc(L(m.role)) + '</p>' +
      (L(m.bio) ? '<p class="small muted">' + esc(L(m.bio)) + '</p>' : '') + '</div></div>';
  }
  function pageHero(title, sub) {
    return '<section class="page-hero"><div class="wrap"><h1>' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div></section>';
  }

  PAGES.about = function () {
    var e = experience(S.practice_since), ex = expText(S.practice_since);
    var ms = pairs(S.milestones);
    var h = pageHero(T('about'), L(S.name) + ' · ' + L(S.designation));
    h += '<section class="section"><div class="wrap about-grid"><div class="about-img">' + avatar(S.lead_photo, L(S.name), 'about-avatar') +
      '<div class="exp-badge"><strong>' + e.years + '+</strong><span>' + esc(T('years')) + '</span></div></div><div>' +
      '<span class="eyebrow dark">' + esc(T('profile')) + '</span><h2>' + esc(L(S.name)) + '</h2><div class="prose">' + formatContent(L(S.bio)) + '</div>' +
      '<ul class="facts"><li>' + icon('gavel') + ' <span><strong>' + esc(T('practisingAt')) + ':</strong> ' + esc(L(S.court)) + '</span></li>' +
      '<li>' + icon('award') + ' <span><strong>' + esc(T('experience')) + ':</strong> ' + esc(ex) + '</span></li>' +
      (S.political_role ? '<li>' + icon('flag') + ' <span><strong>' + esc(T('politicalRole')) + ':</strong> ' + esc(L(S.political_role)) + '</span></li>' : '') +
      '</ul></div></div></section>';
    h += '<section class="section alt"><div class="wrap two-col"><div class="card pad"><h3>' + icon('award') + ' ' + esc(T('eduEnrol')) + '</h3><ul class="ticks">' +
      lines(S.education).map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card pad"><h3>' + icon('users') + ' ' + esc(T('memberships')) + '</h3><ul class="ticks">' +
      lines(S.memberships).map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></div></div></section>';
    if (ms.length) h += '<section class="section"><div class="wrap"><div class="sec-head"><span class="eyebrow dark">' + esc(T('journey')) + '</span><h2>' + esc(T('milestones')) + '</h2></div><ol class="timeline">' +
      ms.map(function (m) { return '<li><span class="year">' + esc(m[0]) + '</span><p>' + esc(m[1]).replace('{experience}', '<strong>' + esc(ex) + '</strong>') + '</p></li>'; }).join('') + '</ol></div></section>';
    h += '<section class="section alt"><div class="wrap narrow"><div class="sec-head"><span class="eyebrow dark">' + esc(T('beyond')) + '</span><h2>' + esc(T('publicSocial')) + '</h2></div>' +
      '<div class="prose">' + formatContent(L(S.public_life)) + '</div><p class="center"><a class="btn btn-navy" href="updates.html?cat=political">' + esc(T('politicalActs')) + '</a> ' +
      '<a class="btn btn-navy" href="updates.html?cat=social">' + esc(T('socialWork')) + '</a></p></div></section>';
    return h;
  };

  PAGES.practice = function () {
    return pageHero(T('practice'), T('practiceSub')) + '<section class="section"><div class="wrap"><div class="grid-3">' +
      (S.practice_areas || []).map(areaCard).join('') + '</div><p class="note">' + esc(T('practiceNote')) + '</p></div></section>' + ctaBlock();
  };

  PAGES.team = function () {
    return pageHero(T('team'), T('teamSub')) + '<section class="section"><div class="wrap">' +
      '<div class="card lead-card">' + avatar(S.lead_photo, L(S.name), 'lead-avatar') + '<div><span class="eyebrow dark">' + esc(T('headChamber')) + '</span>' +
      '<h2>' + esc(L(S.name)) + '</h2><p class="role">' + esc(L(S.designation)) + ' · ' + esc(expText(S.practice_since)) + '</p>' +
      (S.political_role ? '<p class="pol">' + icon('flag') + ' ' + esc(L(S.political_role)) + '</p>' : '') +
      '<p>' + esc(cut(L(S.bio), 320)) + '</p><a class="more" href="about.html">' + esc(T('fullProfile')) + '</a></div></div>' +
      '<div class="grid-4 mt">' + (S.team || []).map(teamCard).join('') + '</div></div></section>';
  };

  PAGES.updates = function () {
    var cat = qs('cat'), q = qs('q').toLowerCase();
    var cats = T('cats');
    var list = publishedPosts().filter(function (p) {
      if (cat && p.category !== cat) return false;
      if (q) {
        var hay = [p.title && p.title.en, p.title && p.title.hi, p.body && p.body.en, p.body && p.body.hi].join(' ').toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
    var chips = '<a class="chip ' + (!cat ? 'on' : '') + '" href="updates.html">' + esc(T('all')) + '</a>' +
      Object.keys(cats).map(function (k) { return '<a class="chip ' + (cat === k ? 'on' : '') + '" href="updates.html?cat=' + k + '">' + esc(cats[k]) + '</a>'; }).join('');
    var h = pageHero(cat ? cats[cat] || T('updatesTitle') : T('updatesTitle'), T('updatesSub'));
    h += '<section class="section"><div class="wrap"><div class="filters"><div class="chips">' + chips + '</div>' +
      '<form class="search" method="get">' + (cat ? '<input type="hidden" name="cat" value="' + esc(cat) + '">' : '') +
      '<input type="search" name="q" value="' + esc(qs('q')) + '" placeholder="' + esc(T('search')) + '"><button class="btn btn-navy">🔍</button></form></div>';
    h += '<div class="updates-layout' + (S.facebook ? '' : ' no-fb') + '"><div>';
    h += list.length ? '<div class="grid-2">' + list.map(postCard).join('') + '</div>' : '<p class="empty">' + esc(T('noUpdates')) + '</p>';
    h += '</div>' + (S.facebook ? '<aside><h3 class="fb-title">' + icon('fb') + ' ' + esc(T('fbTitle')) + '</h3>' + fbFeed(900) + '</aside>' : '') + '</div></div></section>';
    return h;
  };

  PAGES.post = function () {
    var id = qs('id');
    var p = POSTS.filter(function (x) { return x.id === id; })[0];
    if (!p) return '<section class="section"><div class="wrap narrow"><h1>' + esc(T('notFound')) + '</h1><p><a href="updates.html">' + esc(T('allUpdates')) + '</a></p></div></section>';
    document.title = L(p.title) + ' | ' + L(S.name);
    var media = p.media || [];
    var images = media.filter(function (m) { return m.type === 'image'; });
    var vids = media.filter(function (m) { return m.type !== 'image'; });
    var url = location.href;
    var h = '<article class="section post"><div class="wrap narrow"><a class="back" href="updates.html">' + esc(T('allUpdates')) + '</a> ' +
      '<span class="tag tag-' + esc(p.category) + ' inline">' + esc(T('cats')[p.category] || p.category) + '</span>' +
      '<h1>' + esc(L(p.title)) + '</h1><div class="meta">' + icon('cal') + ' ' + esc(fmtDate(p.date)) + '</div>';
    if (p.cover) h += '<img class="post-cover" src="' + esc(p.cover) + '" alt="">';
    vids.forEach(function (v) {
      if (v.type === 'youtube') h += '<div class="video-wrap"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(v.id) + '" title="YouTube" loading="lazy" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div>';
      else if (v.type === 'video') h += '<div class="video-wrap"><video src="' + esc(v.src) + '" controls preload="metadata" playsinline></video></div>';
      else if (v.type === 'facebook') h += '<div class="fb-post"><iframe src="' + esc(fbEmbed(v.url, 500)) + '" width="500" height="620" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen loading="lazy" allow="clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe><a href="' + esc(v.url) + '" target="_blank" rel="noopener">' + icon('fb') + ' Facebook</a></div>';
      if (L(v.caption)) h += '<p class="caption">' + esc(L(v.caption)) + '</p>';
    });
    h += '<div class="prose">' + formatContent(L(p.body)) + '</div>';
    if (images.length) h += '<h3 class="mt">' + esc(T('photos')) + '</h3><div class="gallery-grid">' +
      images.map(function (m) { return mediaTile({ m: m, caption: L(m.caption) }); }).join('') + '</div>';
    h += '<div class="share">' + esc(T('share')) +
      ' <a href="https://wa.me/?text=' + encodeURIComponent(L(p.title) + ' ' + url) + '" target="_blank" rel="noopener">WhatsApp</a>' +
      ' <a href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '" target="_blank" rel="noopener">Facebook</a>' +
      ' <a href="https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(L(p.title)) + '" target="_blank" rel="noopener">X</a>' +
      ' <button type="button" class="linklike" data-copy="' + esc(url) + '">' + esc(T('copyLink')) + '</button></div></div></article>';
    var rel = publishedPosts().filter(function (x) { return x.category === p.category && x.id !== p.id; }).slice(0, 3);
    if (rel.length) h += '<section class="section alt"><div class="wrap"><div class="sec-head"><h2>' + esc(T('moreIn')) + ' ' + esc(T('cats')[p.category] || '') + '</h2></div><div class="grid-3">' + rel.map(postCard).join('') + '</div></div></section>';
    return h;
  };

  PAGES.gallery = function () {
    var cat = qs('cat'), type = qs('type'), cats = T('cats');
    var items = allMedia().filter(function (x) {
      if (cat && x.cat !== cat) return false;
      if (type === 'photos' && x.m.type !== 'image') return false;
      if (type === 'videos' && x.m.type === 'image') return false;
      return true;
    });
    function link(c, t) { var p = []; if (c) p.push('cat=' + c); if (t) p.push('type=' + t); return 'gallery.html' + (p.length ? '?' + p.join('&') : ''); }
    var h = pageHero(T('galleryTitle'), T('gallerySub'));
    h += '<section class="section"><div class="wrap"><div class="filters"><div class="chips"><a class="chip ' + (!cat ? 'on' : '') + '" href="' + link('', type) + '">' + esc(T('all')) + '</a>' +
      Object.keys(cats).map(function (k) { return '<a class="chip ' + (cat === k ? 'on' : '') + '" href="' + link(k, type) + '">' + esc(cats[k]) + '</a>'; }).join('') + '</div>' +
      '<div class="chips"><a class="chip ' + (!type ? 'on' : '') + '" href="' + link(cat, '') + '">' + esc(T('photosVideos')) + '</a>' +
      '<a class="chip ' + (type === 'photos' ? 'on' : '') + '" href="' + link(cat, 'photos') + '">' + esc(T('photos')) + '</a>' +
      '<a class="chip ' + (type === 'videos' ? 'on' : '') + '" href="' + link(cat, 'videos') + '">' + esc(T('videos')) + '</a></div></div>';
    h += items.length ? '<div class="gallery-grid big">' + items.map(mediaTile).join('') + '</div>' : '<p class="empty">' + esc(T('noGallery')) + '</p>';
    h += '</div></section>';
    return h;
  };

  PAGES.contact = function () {
    var wa = String(S.whatsapp || '').replace(/\D/g, '');
    var h = pageHero(T('contact'), T('contactSub'));
    h += '<section class="section"><div class="wrap contact-grid"><div><div class="card pad info-list">' +
      '<div>' + icon('pin') + '<div><strong>' + esc(T('address')) + '</strong><p>' + nl2br(L(S.address)) + '</p></div></div>' +
      '<div>' + icon('phone') + '<div><strong>' + esc(T('phone')) + '</strong><p><a href="tel:' + esc(digits(S.phone)) + '">' + esc(S.phone) + '</a></p></div></div>' +
      (wa ? '<div>' + icon('wa') + '<div><strong>' + esc(T('whatsapp')) + '</strong><p><a href="https://wa.me/' + wa + '" target="_blank" rel="noopener">' + esc(T('msgWhatsApp')) + '</a></p></div></div>' : '') +
      '<div>' + icon('mail') + '<div><strong>' + esc(T('email')) + '</strong><p><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a></p></div></div>' +
      '<div>' + icon('clock') + '<div><strong>' + esc(T('timings')) + '</strong><p>' + nl2br(L(S.office_hours)) + '</p></div></div></div>' +
      (S.map_query ? '<div class="map"><iframe loading="lazy" title="Map" src="https://maps.google.com/maps?q=' + encodeURIComponent(S.map_query) + '&output=embed"></iframe></div>' : '') +
      '</div><div class="card pad"><h2>' + esc(T('sendMsg')) + '</h2><div id="formMsg"></div><form class="form" id="contactForm">' +
      '<label>' + esc(T('yourName')) + '<input name="name" required maxlength="100"></label>' +
      '<label>' + esc(T('yourPhone')) + '<input name="phone" required inputmode="tel" maxlength="16"></label>' +
      '<label>' + esc(T('subject')) + '<input name="subject" maxlength="150"></label>' +
      '<label>' + esc(T('message')) + '<textarea name="message" rows="6" required maxlength="2000"></textarea></label>' +
      '<p class="small muted">' + esc(T('formNote')) + '</p>' +
      (wa ? '<button class="btn btn-gold" type="submit" data-via="wa">' + icon('wa') + ' ' + esc(T('sendWA')) + '</button>' : '') +
      '<button class="btn btn-navy" type="submit" data-via="mail">' + icon('mail') + ' ' + esc(T('sendEmail')) + '</button></form></div></div></section>';
    return h;
  };

  PAGES.disclaimer = function () {
    return pageHero(T('disclaimerPrivacy')) + '<section class="section"><div class="wrap narrow prose"><h3>' + esc(T('discTitle')) + '</h3><p>' + esc(T('discIntro')) + '</p><ul>' +
      T('disc').map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul><h3>' + esc(T('privacyTitle')) + '</h3>' +
      T('privacy').map(function (d) { return '<p>' + esc(d) + '</p>'; }).join('') + '</div></section>';
  };

  /* ---------------- behaviour ---------------- */
  function bind() {
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        try { localStorage.setItem('lang', b.getAttribute('data-lang')); } catch (e) {}
        LANG = b.getAttribute('data-lang');
        render();
      });
    });
    var tog = $('.nav-toggle');
    if (tog) tog.addEventListener('click', function () { document.body.classList.toggle('nav-open'); });

    var modal = $('#disclaimer');
    var ok = false;
    try { ok = localStorage.getItem('disclaimer_ok') === '1'; } catch (e) {}
    if (modal && !ok) {
      modal.hidden = false;
      $('#agreeBtn').addEventListener('click', function () { try { localStorage.setItem('disclaimer_ok', '1'); } catch (e) {} modal.hidden = true; });
    }

    var lb = $('#lightbox'), items = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]')), idx = 0;
    function show(i) {
      idx = (i + items.length) % items.length;
      lb.querySelector('img').src = items[idx].getAttribute('href');
      lb.querySelector('.lb-cap').textContent = items[idx].getAttribute('data-caption') || '';
      lb.hidden = false;
    }
    items.forEach(function (a, i) { a.addEventListener('click', function (e) { e.preventDefault(); show(i); }); });
    if (lb) {
      lb.querySelector('.lb-close').onclick = function () { lb.hidden = true; };
      lb.querySelector('.lb-prev').onclick = function () { show(idx - 1); };
      lb.querySelector('.lb-next').onclick = function () { show(idx + 1); };
      lb.onclick = function (e) { if (e.target === lb) lb.hidden = true; };
    }
    document.onkeydown = function (e) {
      if (!lb || lb.hidden) return;
      if (e.key === 'Escape') lb.hidden = true;
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    };

    document.querySelectorAll('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(b.getAttribute('data-copy')); b.textContent = T('copied'); });
    });

    var form = $('#contactForm');
    if (form) {
      var via = 'wa';
      form.querySelectorAll('button[data-via]').forEach(function (b) { b.addEventListener('click', function () { via = b.getAttribute('data-via'); }); });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var f = new FormData(form);
        var name = String(f.get('name') || '').trim(), phone = String(f.get('phone') || '').trim(), msg = String(f.get('message') || '').trim(), sub = String(f.get('subject') || '').trim();
        if (!name || !phone || !msg) { $('#formMsg').innerHTML = '<div class="alert error">' + esc(T('fillRequired')) + '</div>'; return; }
        var text = (LANG === 'hi' ? 'नाम: ' : 'Name: ') + name + '\n' + (LANG === 'hi' ? 'फोन: ' : 'Phone: ') + phone + (sub ? '\n' + (LANG === 'hi' ? 'विषय: ' : 'Subject: ') + sub : '') + '\n\n' + msg;
        if (via === 'wa') window.open('https://wa.me/' + String(S.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(text), '_blank');
        else location.href = 'mailto:' + S.email + '?subject=' + encodeURIComponent(sub || ('Website enquiry – ' + name)) + '&body=' + encodeURIComponent(text);
      });
    }
  }

  /* GoatCounter – free, cookie-less visitor counting (set "goatcounter" in site.json) */
  var gcLoaded = false;
  function counter() {
    if (!S.goatcounter) return;
    var code = String(S.goatcounter).replace(/[^a-z0-9-]/gi, '');
    var isLocal = /^(localhost|127\.|192\.168\.)/.test(location.hostname) || location.protocol === 'file:';
    if (!gcLoaded && !isLocal) {
      gcLoaded = true;
      var s = document.createElement('script');
      s.async = true; s.src = 'https://gc.zgo.at/count.js';
      s.setAttribute('data-goatcounter', 'https://' + code + '.goatcounter.com/count');
      document.body.appendChild(s);
    }
    var el = $('#visitCount');
    if (el) fetch('https://' + code + '.goatcounter.com/counter/TOTAL.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { el.textContent = j && j.count ? String(j.count).replace(/\s/g, ',') : '—'; })
      .catch(function () { el.textContent = '—'; });
  }

  function render() {
    var page = document.body.getAttribute('data-page') || 'home';
    document.documentElement.lang = LANG;
    document.body.classList.toggle('lang-hi', LANG === 'hi');
    if (page !== 'post') document.title = (page === 'home' ? '' : T(page === 'disclaimer' ? 'disclaimerPrivacy' : page) + ' | ') + L(S.name) + ' – ' + L(S.designation);
    var html = renderHeader(page) + '<main>' + (PAGES[page] || PAGES.home)() + '</main>' + renderFooter();
    $('#app').innerHTML = html;
    var meta = $('meta[name=description]');
    if (meta) meta.setAttribute('content', L(S.tagline));
    bind();
    counter();
    window.scrollTo(0, 0);
  }

  Promise.all([getJSON('data/site.json'), getJSON('data/posts.json').catch(function () { return []; }), getJSON('data/gallery.json').catch(function () { return []; })])
    .then(function (r) { S = r[0]; POSTS = r[1] || []; GALLERY = r[2] || []; render(); })
    .catch(function (e) { $('#app').innerHTML = '<p style="padding:2rem">Could not load website data. ' + esc(e.message) + '</p>'; });

  // exposed for the admin preview / testing
  window.__site = { experience: experience, formatContent: formatContent };
})();
