import { BibleVersion } from '../types';

/**
 * Display language for the reading itself (passage titles, book names,
 * chapter headings and the date), following the chosen Bible version.
 * App menus stay in English.
 */
export type ReadingLanguage = 'en' | 'id' | 'hi' | 'hi-Latn';

export function readingLanguage(version: BibleVersion): ReadingLanguage {
  switch (version) {
    case 'AYT': return 'id';
    case 'HIN': return 'hi';
    case 'HINR': return 'hi-Latn';
    default: return 'en';
  }
}

// Canonical English book names, in Bible order.
const EN_BOOKS = [
  "Genesis",
  "Exodus",
  "Leviticus",
  "Numbers",
  "Deuteronomy",
  "Joshua",
  "Judges",
  "Ruth",
  "1 Samuel",
  "2 Samuel",
  "1 Kings",
  "2 Kings",
  "1 Chronicles",
  "2 Chronicles",
  "Ezra",
  "Nehemiah",
  "Esther",
  "Job",
  "Psalm",
  "Proverbs",
  "Ecclesiastes",
  "Song Of Solomon",
  "Isaiah",
  "Jeremiah",
  "Lamentations",
  "Ezekiel",
  "Daniel",
  "Hosea",
  "Joel",
  "Amos",
  "Obadiah",
  "Jonah",
  "Micah",
  "Nahum",
  "Habakkuk",
  "Zephaniah",
  "Haggai",
  "Zechariah",
  "Malachi",
  "Matthew",
  "Mark",
  "Luke",
  "John",
  "Acts",
  "Romans",
  "1 Corinthians",
  "2 Corinthians",
  "Galatians",
  "Ephesians",
  "Philippians",
  "Colossians",
  "1 Thessalonians",
  "2 Thessalonians",
  "1 Timothy",
  "2 Timothy",
  "Titus",
  "Philemon",
  "Hebrews",
  "James",
  "1 Peter",
  "2 Peter",
  "1 John",
  "2 John",
  "3 John",
  "Jude",
  "Revelation",
];

// Indonesian (LAI / AYT) book names.
const ID_BOOKS = [
  "Kejadian",
  "Keluaran",
  "Imamat",
  "Bilangan",
  "Ulangan",
  "Yosua",
  "Hakim-Hakim",
  "Rut",
  "1 Samuel",
  "2 Samuel",
  "1 Raja-Raja",
  "2 Raja-Raja",
  "1 Tawarikh",
  "2 Tawarikh",
  "Ezra",
  "Nehemia",
  "Ester",
  "Ayub",
  "Mazmur",
  "Amsal",
  "Pengkhotbah",
  "Kidung Agung",
  "Yesaya",
  "Yeremia",
  "Ratapan",
  "Yehezkiel",
  "Daniel",
  "Hosea",
  "Yoel",
  "Amos",
  "Obaja",
  "Yunus",
  "Mikha",
  "Nahum",
  "Habakuk",
  "Zefanya",
  "Hagai",
  "Zakharia",
  "Maleakhi",
  "Matius",
  "Markus",
  "Lukas",
  "Yohanes",
  "Kisah Para Rasul",
  "Roma",
  "1 Korintus",
  "2 Korintus",
  "Galatia",
  "Efesus",
  "Filipi",
  "Kolose",
  "1 Tesalonika",
  "2 Tesalonika",
  "1 Timotius",
  "2 Timotius",
  "Titus",
  "Filemon",
  "Ibrani",
  "Yakobus",
  "1 Petrus",
  "2 Petrus",
  "1 Yohanes",
  "2 Yohanes",
  "3 Yohanes",
  "Yudas",
  "Wahyu",
];

// Hindi book names.
const HI_BOOKS = [
  "उत्पत्ति",
  "निर्गमन",
  "लैव्यव्यवस्था",
  "गिनती",
  "व्यवस्थाविवरण",
  "यहोशू",
  "न्यायियों",
  "रूत",
  "1 शमूएल",
  "2 शमूएल",
  "1 राजाओं",
  "2 राजाओं",
  "1 इतिहास",
  "2 इतिहास",
  "एज्रा",
  "नहेम्याह",
  "एस्तेर",
  "अय्यूब",
  "भजन संहिता",
  "नीतिवचन",
  "सभोपदेशक",
  "श्रेष्ठगीत",
  "यशायाह",
  "यिर्मयाह",
  "विलापगीत",
  "यहेजकेल",
  "दानिय्येल",
  "होशे",
  "योएल",
  "आमोस",
  "ओबद्याह",
  "योना",
  "मीका",
  "नहूम",
  "हबक्कूक",
  "सपन्याह",
  "हाग्गै",
  "जकर्याह",
  "मलाकी",
  "मत्ती",
  "मरकुस",
  "लूका",
  "यूहन्ना",
  "प्रेरितों के काम",
  "रोमियों",
  "1 कुरिन्थियों",
  "2 कुरिन्थियों",
  "गलातियों",
  "इफिसियों",
  "फिलिप्पियों",
  "कुलुस्सियों",
  "1 थिस्सलुनीकियों",
  "2 थिस्सलुनीकियों",
  "1 तीमुथियुस",
  "2 तीमुथियुस",
  "तीतुस",
  "फिलेमोन",
  "इब्रानियों",
  "याकूब",
  "1 पतरस",
  "2 पतरस",
  "1 यूहन्ना",
  "2 यूहन्ना",
  "3 यूहन्ना",
  "यहूदा",
  "प्रकाशितवाक्य",
];

// Hindi book names in Roman script, transliterated the same way as the HIN-R text.
const HI_LATN_BOOKS = [
  "Utpatti",
  "Nirgaman",
  "Laivyavyavastha",
  "Gintee",
  "Vyavasthaavivran",
  "Yahoshoo",
  "Nyaayiyon",
  "Root",
  "1 Shamooel",
  "2 Shamooel",
  "1 Raajaaon",
  "2 Raajaaon",
  "1 Itihaas",
  "2 Itihaas",
  "Ejra",
  "Nahemyaah",
  "Ester",
  "Ayyoob",
  "Bhajan Sanhita",
  "Neetivchan",
  "Sabhopadeshak",
  "Shreshthageet",
  "Yashaayaah",
  "Yirmayaah",
  "Vilaapgeet",
  "Yahejkel",
  "Daaniyyel",
  "Hoshe",
  "Yoel",
  "Aamos",
  "Obadyaah",
  "Yona",
  "Meeka",
  "Nahoom",
  "Habakkook",
  "Sapanyaah",
  "Haaggai",
  "Jakaryaah",
  "Malaakee",
  "Mattee",
  "Markus",
  "Looka",
  "Yoohanna",
  "Preriton ke Kaam",
  "Romiyon",
  "1 Kurinthiyon",
  "2 Kurinthiyon",
  "Galaatiyon",
  "Iphisiyon",
  "Philippiyon",
  "Kulussiyon",
  "1 Thissaluneekiyon",
  "2 Thissaluneekiyon",
  "1 Teemuthiyus",
  "2 Teemuthiyus",
  "Teetus",
  "Philemon",
  "Ibraaniyon",
  "Yaakoob",
  "1 Patras",
  "2 Patras",
  "1 Yoohanna",
  "2 Yoohanna",
  "3 Yoohanna",
  "Yahooda",
  "Prakaashitavaakya",
];

const BOOKS: Record<Exclude<ReadingLanguage, 'en'>, string[]> = {
  id: ID_BOOKS,
  hi: HI_BOOKS,
  'hi-Latn': HI_LATN_BOOKS,
};

// English spellings that can appear in references, longest first so that
// e.g. "1 John" wins over "John". Variants map to their canonical index.
const EN_LOOKUP: [string, number][] = [
  ...EN_BOOKS.map((b, i) => [b.toLowerCase(), i] as [string, number]),
  ['psalms', 18] as [string, number],
  ['song of songs', 21] as [string, number],
].sort((a, b) => b[0].length - a[0].length);

/**
 * Turn an English reference such as "Genesis 1-2" or "Psalm 23:1-6" into the
 * reading language, e.g. "Kejadian 1-2" or "भजन संहिता 23:1-6".
 */
export function localizeReference(reference: string, version: BibleVersion): string {
  const lang = readingLanguage(version);
  if (lang === 'en') return reference;
  const lower = reference.toLowerCase();
  for (const [name, i] of EN_LOOKUP) {
    if (lower.startsWith(name) && (lower.length === name.length || lower[name.length] === ' ')) {
      return BOOKS[lang][i] + reference.slice(name.length);
    }
  }
  return reference;
}

// AYT's own short book names (as used in the AYT source), e.g. "Kej", "Mzm".
const ID_SHORT_BOOKS = ["Kej", "Kel", "Im", "Bil", "Ul", "Yos", "Hak", "Rut", "1Sam", "2Sam", "1Raj", "2Raj", "1Taw", "2Taw", "Ezr", "Neh", "Est", "Ayb", "Mzm", "Ams", "Pkh", "Kid", "Yes", "Yer", "Rat", "Yeh", "Dan", "Hos", "Yl", "Am", "Ob", "Yun", "Mi", "Nah", "Hab", "Zef", "Hag", "Za", "Mal", "Mat", "Mrk", "Luk", "Yoh", "Kis", "Rm", "1Kor", "2Kor", "Gal", "Ef", "Flp", "Kol", "1Tes", "2Tes", "1Tim", "2Tim", "Tit", "Flm", "Ibr", "Yak", "1Ptr", "2Ptr", "1Yoh", "2Yoh", "3Yoh", "Yud", "Why"];

// Hindi short names for passage buttons. Hindi has no single standard set, so
// these keep the main word of multi-word names and cut long names after a full
// syllable (e.g. भजन संहिता -> भजन, लैव्यव्यवस्था -> लैव्य). Short names stay whole.
const HI_SHORT_BOOKS = [
  "उत्पत्ति",
  "निर्गमन",
  "लैव्य",
  "गिनती",
  "व्यव",
  "यहोशू",
  "न्याय",
  "रूत",
  "1 शमूएल",
  "2 शमूएल",
  "1 राजा",
  "2 राजा",
  "1 इतिहास",
  "2 इतिहास",
  "एज्रा",
  "नहेम",
  "एस्तेर",
  "अय्यूब",
  "भजन",
  "नीति",
  "सभो",
  "श्रेष्ठ",
  "यशा",
  "यिर्म",
  "विलाप",
  "यहेज",
  "दानि",
  "होशे",
  "योएल",
  "आमोस",
  "ओबद",
  "योना",
  "मीका",
  "नहूम",
  "हबक",
  "सपन",
  "हाग्गै",
  "जकर",
  "मलाकी",
  "मत्ती",
  "मरकुस",
  "लूका",
  "यूहन्ना",
  "प्रेरितों",
  "रोमियों",
  "1 कुरि",
  "2 कुरि",
  "गला",
  "इफि",
  "फिलि",
  "कुलु",
  "1 थिस्स",
  "2 थिस्स",
  "1 तीमु",
  "2 तीमु",
  "तीतुस",
  "फिले",
  "इब्रा",
  "याकूब",
  "1 पतरस",
  "2 पतरस",
  "1 यूहन्ना",
  "2 यूहन्ना",
  "3 यूहन्ना",
  "यहूदा",
  "प्रका",
];

// The same short names in Roman script, transliterated like the HIN-R text.
const HI_LATN_SHORT_BOOKS = [
  "Utpatti",
  "Nirgaman",
  "Laivya",
  "Gintee",
  "Vyav",
  "Yahoshoo",
  "Nyaay",
  "Root",
  "1 Shamooel",
  "2 Shamooel",
  "1 Raaja",
  "2 Raaja",
  "1 Itihaas",
  "2 Itihaas",
  "Ejra",
  "Nahem",
  "Ester",
  "Ayyoob",
  "Bhajan",
  "Neeti",
  "Sabho",
  "Shreshth",
  "Yasha",
  "Yirm",
  "Vilaap",
  "Yahej",
  "Daani",
  "Hoshe",
  "Yoel",
  "Aamos",
  "Obad",
  "Yona",
  "Meeka",
  "Nahoom",
  "Habak",
  "Sapan",
  "Haaggai",
  "Jakar",
  "Malaakee",
  "Mattee",
  "Markus",
  "Looka",
  "Yoohanna",
  "Preriton",
  "Romiyon",
  "1 Kuri",
  "2 Kuri",
  "Gala",
  "Iphi",
  "Phili",
  "Kulu",
  "1 Thiss",
  "2 Thiss",
  "1 Teemu",
  "2 Teemu",
  "Teetus",
  "Phile",
  "Ibra",
  "Yaakoob",
  "1 Patras",
  "2 Patras",
  "1 Yoohanna",
  "2 Yoohanna",
  "3 Yoohanna",
  "Yahooda",
  "Praka",
];

const SHORT_BOOKS: Record<Exclude<ReadingLanguage, 'en'>, string[]> = {
  id: ID_SHORT_BOOKS,
  hi: HI_SHORT_BOOKS,
  'hi-Latn': HI_LATN_SHORT_BOOKS,
};

/**
 * Short label for a passage button, e.g. "Gen 1-2" -> "Kej 1-2" (AYT),
 * "Ps 23" -> "भजन 23" (HIN) or "Bhajan 23" (HIN-R). Takes the full English
 * reference (after expanding abbreviations) and the original short reference;
 * English versions keep the original.
 */
export function shortReference(fullEnglishReference: string, original: string, version: BibleVersion): string {
  const lang = readingLanguage(version);
  if (lang === 'en') return original;
  const lower = fullEnglishReference.toLowerCase();
  for (const [name, i] of EN_LOOKUP) {
    if (lower.startsWith(name) && (lower.length === name.length || lower[name.length] === ' ')) {
      return SHORT_BOOKS[lang][i] + fullEnglishReference.slice(name.length);
    }
  }
  return original;
}

export function chapterLabel(version: BibleVersion): string {
  switch (readingLanguage(version)) {
    case 'id': return 'Pasal';
    case 'hi': return 'अध्याय';
    case 'hi-Latn': return "Adhyaay";
    default: return 'Chapter';
  }
}

const HI_LATN_WEEKDAYS = ["Ravivaar", "Somvaar", "Mangalvaar", "Budhvaar", "Guruvaar", "Shukravaar", "Shanivaar"];
const HI_LATN_MONTHS = ["Janvaree", "Farvaree", "Maarch", "Aprail", "Maee", "Joon", "Julaaee", "Agast", "Sitambar", "Aktoobar", "Navambar", "Disambar"];

function part(date: Date, timeZone: string | undefined, opts: Intl.DateTimeFormatOptions, locale = 'en-US') {
  return new Intl.DateTimeFormat(locale, { timeZone, ...opts }).format(date);
}

/** Weekday name, e.g. "Tuesday", "Selasa", "मंगलवार", "Mangalvaar". */
export function formatWeekday(date: Date, version: BibleVersion, timeZone?: string): string {
  switch (readingLanguage(version)) {
    case 'id': return part(date, timeZone, { weekday: 'long' }, 'id-ID');
    case 'hi': return part(date, timeZone, { weekday: 'long' }, 'hi-IN');
    case 'hi-Latn': {
      const order = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return HI_LATN_WEEKDAYS[order.indexOf(part(date, timeZone, { weekday: 'short' }))];
    }
    default: return part(date, timeZone, { weekday: 'long' });
  }
}

/** Month and day, e.g. "December 1st", "1 Desember", "1 दिसंबर", "1 Disambar". */
export function formatMonthDay(date: Date, version: BibleVersion, timeZone?: string): string {
  const day = parseInt(part(date, timeZone, { day: 'numeric' }), 10);
  switch (readingLanguage(version)) {
    case 'id': return `${day} ${part(date, timeZone, { month: 'long' }, 'id-ID')}`;
    case 'hi': return `${day} ${part(date, timeZone, { month: 'long' }, 'hi-IN')}`;
    case 'hi-Latn': {
      const m = parseInt(part(date, timeZone, { month: 'numeric' }), 10);
      return `${day} ${HI_LATN_MONTHS[m - 1]}`;
    }
    default: {
      const s = ['th', 'st', 'nd', 'rd'];
      const v = day % 100;
      return `${part(date, timeZone, { month: 'long' })} ${day + (s[(v - 20) % 10] || s[v] || s[0])}`;
    }
  }
}

// ---------------------------------------------------------------------------
// Sharing in the reader's language
// ---------------------------------------------------------------------------

/** Short path segment for language-specific share links, e.g. /brp/hin. */
const SHARE_PATHS: Partial<Record<BibleVersion, string>> = { AYT: 'ayt', HIN: 'hin', HINR: 'hinr' };

export function sharePathSegment(version: BibleVersion): string | null {
  return SHARE_PATHS[version] ?? null;
}

/** The version a share link points at, from a path like "/brp/hin" or a "?v=hin" query. */
export function versionFromLocation(pathname: string, search = ''): BibleVersion | null {
  const fromQuery = new URLSearchParams(search).get('v');
  const segment = (fromQuery ?? pathname.split('/').filter(Boolean).pop() ?? '').toLowerCase();
  const match = (Object.entries(SHARE_PATHS) as [BibleVersion, string][]).find(([, s]) => s === segment);
  return match ? match[0] : null;
}

/** Message used when sharing today's reading, in the reading's language. */
export function shareMessage(passages: string, version: BibleVersion): string {
  switch (readingLanguage(version)) {
    case 'id': return `Ayo baca Alkitab bersama saya hari ini: ${passages}`;
    case 'hi': return `आज के बाइबल पाठ में मेरे साथ जुड़िए: ${passages}`;
    case 'hi-Latn': return `Aaj ke Bible paath mein mere saath judiye: ${passages}`;
    default: return `Join me in today's Bible reading: ${passages}`;
  }
}

// ---------------------------------------------------------------------------
// Audio voice names (Adam / Eve) in the reading's language
// ---------------------------------------------------------------------------

const VOICE_TEXT: Record<ReadingLanguage, Record<'onyx' | 'shimmer', { label: string; description: string }>> = {
  en: {
    onyx: { label: 'Adam', description: 'Deep, warm, authoritative' },
    shimmer: { label: 'Eve', description: 'Soft, warm female voice' },
  },
  id: {
    onyx: { label: 'Adam', description: 'Dalam, hangat, berwibawa' },
    shimmer: { label: 'Hawa', description: 'Suara wanita yang lembut dan hangat' },
  },
  hi: {
    onyx: { label: 'आदम', description: 'गहरी, गर्म, प्रभावशाली आवाज़' },
    shimmer: { label: 'हव्वा', description: 'कोमल, मधुर स्त्री आवाज़' },
  },
  'hi-Latn': {
    onyx: { label: 'Aadam', description: 'Gahri, garm, prabhaavshaali aavaaz' },
    shimmer: { label: 'Havva', description: 'Komal, madhur stree aavaaz' },
  },
};

export function voiceText(voice: string, version: BibleVersion): { label: string; description: string } | null {
  const v = VOICE_TEXT[readingLanguage(version)][voice as 'onyx' | 'shimmer'];
  return v ?? null;
}

// ---------------------------------------------------------------------------
// Audio player messages and labels in the reading's language
// ---------------------------------------------------------------------------

export interface PlayerText {
  listen: string;
  closeAudio: string;
  loading: string;
  preparing: string;
  notAvailable: string;
  failed: string;
  retry: string;
  play: string;
  pause: string;
  loadingNext: string;
  seek: string;
  mute: string;
  unmute: string;
  restart: string;
}

const PLAYER_TEXT: Record<ReadingLanguage, PlayerText> = {
  en: {
    listen: 'Listen',
    closeAudio: 'Close audio',
    loading: 'Loading audio…',
    preparing: 'Preparing audio, this can take up to a minute the first time…',
    notAvailable: "Audio isn't available for this passage yet",
    failed: "Couldn't load audio",
    retry: 'Retry',
    play: 'Play',
    pause: 'Pause',
    loadingNext: 'Loading next part',
    seek: 'Seek',
    mute: 'Mute',
    unmute: 'Unmute',
    restart: 'Restart',
  },
  id: {
    listen: 'Dengarkan',
    closeAudio: 'Tutup audio',
    loading: 'Memuat audio…',
    preparing: 'Menyiapkan audio, pertama kali bisa memakan waktu hingga satu menit…',
    notAvailable: 'Audio untuk bacaan ini belum tersedia',
    failed: 'Audio gagal dimuat',
    retry: 'Coba lagi',
    play: 'Putar',
    pause: 'Jeda',
    loadingNext: 'Memuat bagian berikutnya',
    seek: 'Geser posisi',
    mute: 'Bisukan',
    unmute: 'Bunyikan',
    restart: 'Putar dari awal',
  },
  hi: {
    listen: 'सुनें',
    closeAudio: 'ऑडियो बंद करें',
    loading: 'ऑडियो लोड हो रहा है…',
    preparing: 'ऑडियो तैयार हो रहा है, पहली बार इसमें एक मिनट तक लग सकता है…',
    notAvailable: 'इस पाठ का ऑडियो अभी उपलब्ध नहीं है',
    failed: 'ऑडियो लोड नहीं हो सका',
    retry: 'फिर से कोशिश करें',
    play: 'चलाएँ',
    pause: 'रोकें',
    loadingNext: 'अगला भाग लोड हो रहा है',
    seek: 'आगे-पीछे करें',
    mute: 'आवाज़ बंद करें',
    unmute: 'आवाज़ चालू करें',
    restart: 'शुरू से चलाएँ',
  },
  'hi-Latn': {
    listen: 'Sunein',
    closeAudio: 'Audio band karein',
    loading: 'Audio load ho raha hai…',
    preparing: 'Audio taiyaar ho raha hai, pehli baar mein ek minute tak lag sakta hai…',
    notAvailable: 'Is paath ka audio abhi uplabdh naheen hai',
    failed: 'Audio load naheen ho saka',
    retry: 'Phir se koshish karein',
    play: 'Chalaayein',
    pause: 'Rokein',
    loadingNext: 'Agla bhaag load ho raha hai',
    seek: 'Aage-peeche karein',
    mute: 'Aavaaz band karein',
    unmute: 'Aavaaz chaalu karein',
    restart: 'Shuru se chalaayein',
  },
};

export function playerText(version: BibleVersion): PlayerText {
  return PLAYER_TEXT[readingLanguage(version)];
}

// ---------------------------------------------------------------------------
// "Add to Home Screen" install guide in the reading's language.
// iPhone menu labels are shown in English too, since the phone's own
// language may differ from the reading language.
// ---------------------------------------------------------------------------

export interface InstallText {
  install: string;
  installApp: string;
  title: string;
  intro: string;
  step1: string;
  step1Hint: string;
  step2: string;
  step2Hint: string;
  step3: string;
  step3Hint: string;
  tipTitle: string;
  tip: string;
  gotIt: string;
  dontShow: string;
  close: string;
}

const INSTALL_TEXT: Record<ReadingLanguage, InstallText> = {
  en: {
    install: 'Install',
    installApp: 'Install app',
    title: 'Add BRP 2026 to your Home Screen',
    intro: 'Open it like an app, one tap from your home screen.',
    step1: 'Tap the Share button',
    step1Hint: "In Safari it's at the bottom of the screen. Don't see it? Tap ••• first.",
    step2: 'Choose "Add to Home Screen"',
    step2Hint: 'Scroll down the list if you need to.',
    step3: 'Tap "Add"',
    step3Hint: 'BRP 2026 appears on your home screen.',
    tipTitle: 'Screen Time tip',
    tip: 'Once it\'s added, go to Settings › Screen Time › Always Allowed and add BRP 2026, so it stays open to you when limits are on.',
    gotIt: 'Got it',
    dontShow: "Don't show this again",
    close: 'Close',
  },
  id: {
    install: 'Pasang',
    installApp: 'Pasang aplikasi',
    title: 'Tambahkan BRP 2026 ke Layar Utama',
    intro: 'Buka seperti aplikasi, cukup satu ketukan dari layar utama.',
    step1: 'Ketuk tombol Bagikan',
    step1Hint: 'Di Safari ada di bagian bawah layar. Tidak terlihat? Ketuk ••• dulu.',
    step2: 'Pilih "Add to Home Screen" (Tambah ke Layar Utama)',
    step2Hint: 'Gulir ke bawah daftar jika perlu.',
    step3: 'Ketuk "Add" (Tambah)',
    step3Hint: 'BRP 2026 akan muncul di layar utama Anda.',
    tipTitle: 'Tips Durasi Layar',
    tip: 'Setelah ditambahkan, buka Pengaturan › Durasi Layar › Selalu Diizinkan lalu tambahkan BRP 2026, agar tetap bisa dibuka saat batas aktif.',
    gotIt: 'Mengerti',
    dontShow: 'Jangan tampilkan lagi',
    close: 'Tutup',
  },
  hi: {
    install: 'इंस्टॉल',
    installApp: 'ऐप इंस्टॉल करें',
    title: 'BRP 2026 को अपनी होम स्क्रीन पर जोड़ें',
    intro: 'इसे ऐप की तरह खोलें, होम स्क्रीन से बस एक टैप में।',
    step1: 'शेयर बटन पर टैप करें',
    step1Hint: 'Safari में यह स्क्रीन के नीचे होता है। न दिखे तो पहले ••• पर टैप करें।',
    step2: '"Add to Home Screen" (होम स्क्रीन में जोड़ें) चुनें',
    step2Hint: 'ज़रूरत हो तो सूची में नीचे स्क्रॉल करें।',
    step3: '"Add" (जोड़ें) पर टैप करें',
    step3Hint: 'BRP 2026 आपकी होम स्क्रीन पर आ जाएगा।',
    tipTitle: 'स्क्रीन टाइम सुझाव',
    tip: 'जोड़ने के बाद Settings › Screen Time › Always Allowed (सेटिंग्स › स्क्रीन टाइम › हमेशा अनुमत) में BRP 2026 जोड़ें, ताकि सीमाएँ लगी होने पर भी यह खुल सके।',
    gotIt: 'ठीक है',
    dontShow: 'फिर से न दिखाएँ',
    close: 'बंद करें',
  },
  'hi-Latn': {
    install: 'Install',
    installApp: 'App install karein',
    title: 'BRP 2026 ko apni home screen par jodein',
    intro: 'Ise app ki tarah kholein, home screen se bas ek tap mein.',
    step1: 'Share button par tap karein',
    step1Hint: 'Safari mein yah screen ke neeche hota hai. Na dikhe to pehle ••• par tap karein.',
    step2: '"Add to Home Screen" chunein',
    step2Hint: 'Zaroorat ho to list mein neeche scroll karein.',
    step3: '"Add" par tap karein',
    step3Hint: 'BRP 2026 aapki home screen par aa jaayega.',
    tipTitle: 'Screen Time sujhaav',
    tip: 'Jodne ke baad Settings › Screen Time › Always Allowed mein jaakar BRP 2026 jodein, taaki seemaayein lagi hone par bhi yah khul sake.',
    gotIt: 'Theek hai',
    dontShow: 'Phir se na dikhaayein',
    close: 'Band karein',
  },
};

export function installText(version: BibleVersion): InstallText {
  return INSTALL_TEXT[readingLanguage(version)];
}
