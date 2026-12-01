import { BibleVersion } from '../types';

// Book name mapping for common abbreviations
const BOOK_MAPPINGS: Record<string, string> = {
  // Old Testament
  'Gen': 'Genesis', 'Ex': 'Exodus', 'Exod': 'Exodus', 'Lev': 'Leviticus',
  'Num': 'Numbers', 'Deut': 'Deuteronomy', 'Josh': 'Joshua', 'Judg': 'Judges',
  '1 Sam': '1 Samuel', '2 Sam': '2 Samuel', '1 Kgs': '1 Kings', '2 Kgs': '2 Kings',
  '1 Chr': '1 Chronicles', '2 Chr': '2 Chronicles', 'Neh': 'Nehemiah',
  'Ps': 'Psalm', 'Prov': 'Proverbs', 'Eccl': 'Ecclesiastes', 'Ecc': 'Ecclesiastes',
  'Song': 'Song Of Solomon', 'Isa': 'Isaiah', 'Jer': 'Jeremiah', 'Lam': 'Lamentations',
  'Ezek': 'Ezekiel', 'Dan': 'Daniel', 'Hos': 'Hosea', 'Obad': 'Obadiah',
  'Jon': 'Jonah', 'Mic': 'Micah', 'Nah': 'Nahum', 'Hab': 'Habakkuk',
  'Zeph': 'Zephaniah', 'Hag': 'Haggai', 'Zech': 'Zechariah', 'Mal': 'Malachi',

  // New Testament
  'Matt': 'Matthew', 'Mt': 'Matthew', 'Mk': 'Mark', 'Lk': 'Luke', 'Jn': 'John',
  'Rom': 'Romans', '1 Cor': '1 Corinthians', '2 Cor': '2 Corinthians',
  'Gal': 'Galatians', 'Eph': 'Ephesians', 'Phil': 'Philippians', 'Col': 'Colossians',
  '1 Thess': '1 Thessalonians', '2 Thess': '2 Thessalonians',
  '1 Tim': '1 Timothy', '2 Tim': '2 Timothy', 'Tit': 'Titus', 'Phlm': 'Philemon',
  'Heb': 'Hebrews', 'Jas': 'James', 'Jam': 'James', '1 Pet': '1 Peter',
  '2 Pet': '2 Peter', '1 Jn': '1 John', '2 Jn': '2 John', '3 Jn': '3 John',
  'Rev': 'Revelation'
};

// Cache for loaded Bible JSON files
const bibleCache: Record<BibleVersion, any> = {} as Record<BibleVersion, any>;

async function loadBibleVersion(version: BibleVersion): Promise<any> {
  if (bibleCache[version]) {
    return bibleCache[version];
  }

  try {
    const response = await fetch(`/bible/${version}_bible.json`);
    if (!response.ok) {
      throw new Error(`Failed to load ${version} Bible`);
    }
    const data = await response.json();
    bibleCache[version] = data;
    return data;
  } catch (error) {
    console.error(`Error loading ${version} Bible:`, error);
    throw error;
  }
}

// Cache for per-book Bible files ("ESV/job" -> chapters)
const bookCache: Record<string, Promise<any>> = {};

/**
 * Load just one book of a version (a few dozen KB) instead of the whole Bible
 * (several MB). Returns the same shape as the full file: { [book]: chapters }.
 * Falls back to the full file when per-book files aren't there (e.g. in dev).
 */
async function loadBookData(version: BibleVersion, book: string): Promise<any> {
  const slug = book.toLowerCase().replace(/\s+/g, '_');
  const key = `${version}/${slug}`;
  if (!bookCache[key]) {
    bookCache[key] = (async () => {
      if (bibleCache[version]) return bibleCache[version];
      try {
        const res = await fetch(`/bible/${version}/${slug}.json`);
        if (res.ok && (res.headers.get('Content-Type') ?? '').includes('json')) {
          return { [book]: await res.json() };
        }
      } catch { /* fall back to the full file */ }
      return loadBibleVersion(version);
    })();
    bookCache[key].catch(() => delete bookCache[key]);
  }
  return bookCache[key];
}

function parseReference(reference: string): { book: string; chapter: string; verses?: string } | null {
  // Clean up the reference
  const cleaned = reference.trim();

  // Match patterns like:
  // - "Gen 1" (single chapter)
  // - "Ecc 6-7" (chapter range)
  // - "John 3:16" (single verse)
  // - "Gen 1:1-10" (verse range)
  const match = cleaned.match(/^([\d\s]*[A-Za-z]+)\s+(\d+(?:-\d+)?)(?::(\d+(?:-\d+)?))?$/);

  if (!match) {
    console.error('Could not parse reference:', cleaned);
    return null;
  }

  let [, bookPart, chapter, verses] = match;
  bookPart = bookPart.trim();

  // Try to find the full book name
  let bookName = bookPart;

  // Check if it's an abbreviation
  if (BOOK_MAPPINGS[bookPart]) {
    bookName = BOOK_MAPPINGS[bookPart];
  }

  return { book: bookName, chapter, verses };
}

async function fetchPassage(reference: string, version: BibleVersion): Promise<string> {
  try {
    const parsed = parseReference(reference);

    if (!parsed) {
      return `Unable to parse reference: ${reference}`;
    }

    const { book, chapter, verses } = parsed;
    const bibleData = await loadBookData(version, book);

    // Check if book exists
    if (!bibleData[book]) {
      console.error(`Book not found: ${book}`, 'Available:', Object.keys(bibleData).slice(0, 10));
      return `Book not found: ${book}`;
    }

    let formattedText = '';

    // Handle chapter ranges (e.g., "6-7")
    if (chapter.includes('-')) {
      const [startChapter, endChapter] = chapter.split('-').map(Number);
      for (let ch = startChapter; ch <= endChapter; ch++) {
        const chapterData = bibleData[book][ch.toString()];
        if (!chapterData) {
          formattedText += `Chapter ${ch} not found in ${book}\n`;
          continue;
        }

        // Add chapter header for multi-chapter passages
        formattedText += `CHAPTER ${ch}\n`;

        const verseNumbers = Object.keys(chapterData).sort((a, b) => Number(a) - Number(b));
        for (const verseNum of verseNumbers) {
          formattedText += `${verseNum} ${chapterData[verseNum]}\n`;
        }
      }
    } else {
      // Single chapter
      // Check if chapter exists
      if (!bibleData[book][chapter]) {
        return `Chapter ${chapter} not found in ${book}`;
      }

      const chapterData = bibleData[book][chapter];

      if (verses) {
        // Specific verse or range
        if (verses.includes('-')) {
          const [start, end] = verses.split('-').map(Number);
          for (let v = start; v <= end; v++) {
            const verseText = chapterData[v.toString()];
            if (verseText) {
              formattedText += `${v} ${verseText}\n`;
            }
          }
        } else {
          // Single verse
          const verseText = chapterData[verses];
          if (verseText) {
            formattedText = `${verses} ${verseText}`;
          }
        }
      } else {
        // Whole chapter
        const verseNumbers = Object.keys(chapterData).sort((a, b) => Number(a) - Number(b));
        for (const verseNum of verseNumbers) {
          formattedText += `${verseNum} ${chapterData[verseNum]}\n`;
        }
      }
    }

    return formattedText.trim() || `${reference} not found`;
  } catch (error) {
    console.error('Error fetching passage:', error);
    return `Error loading ${reference}: ${error instanceof Error ? error.message : 'Unknown error'}`;
  }
}

export async function fetchReadingPassages(
  reading: string,
  version: BibleVersion
): Promise<Array<{ reference: string; text: string }>> {
  const passages = reading.split(';').map(r => r.trim());

  const results = await Promise.all(
    passages.map(async (passage) => ({
      reference: passage,
      text: await fetchPassage(passage, version)
    }))
  );

  return results;
}
