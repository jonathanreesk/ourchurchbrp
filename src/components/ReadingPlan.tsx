import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Calendar, Check, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { ReadingPlan as ReadingPlanType, BibleVersion } from '../types';
import { fetchReadingPassages } from '../services/bibleService';
import { VersionSelector } from './VersionSelector';
import { HindiScriptToggle } from './HindiScriptToggle';
import { ShareButton } from './ShareButton';
import { localizeReference, shortReference, chapterLabel, formatWeekday, formatMonthDay, shareMessage, sharePathSegment, versionFromLocation } from '../lib/readingLanguage';
import { TextSizeControl, MIN_TEXT_SIZE, MAX_TEXT_SIZE } from './TextSizeControl';

function getCSTDate() {
  // Use local timezone to avoid date parsing issues
  return new Date();
}

const VERSION_KEY = 'bible-version';
const ALL_VERSIONS: BibleVersion[] = ['ESV', 'NIV', 'NLT', 'AYT', 'HIN', 'HINR'];

/** The version the reader picked last time, so they don't have to choose it again.
 *  A language share link (e.g. ?v=hin) wins, and is remembered. */
function loadVersion(): BibleVersion {
  const fromLink = versionFromLocation(window.location.pathname, window.location.search);
  if (fromLink) {
    try { localStorage.setItem(VERSION_KEY, fromLink); } catch { /* storage unavailable */ }
    window.history.replaceState(window.history.state, '', '/');
    return fromLink;
  }
  try {
    const v = localStorage.getItem(VERSION_KEY) as BibleVersion | null;
    if (v && ALL_VERSIONS.includes(v)) return v;
  } catch { /* storage unavailable */ }
  return 'ESV';
}

const TEXT_SIZE_KEY = 'reading-text-size';

function loadTextSize(fallback: number): number {
  try {
    const n = Number(localStorage.getItem(TEXT_SIZE_KEY));
    if (n >= MIN_TEXT_SIZE && n <= MAX_TEXT_SIZE) return n;
  } catch { /* storage unavailable */ }
  return fallback;
}

export function ReadingPlan() {
  const [currentDate, setCurrentDate] = useState(getCSTDate());
  const [reading, setReading] = useState<ReadingPlanType | null>(null);
  const [selectedPassage, setSelectedPassage] = useState<string | null>(null);
  const [passageText, setPassageText] = useState<string>('');
  const [version, setVersionState] = useState<BibleVersion>(loadVersion);
  const setVersion = useCallback((v: BibleVersion) => {
    setVersionState(v);
    try { localStorage.setItem(VERSION_KEY, v); } catch { /* storage unavailable */ }
  }, []);
  const [loading, setLoading] = useState(true);
  const [loadingPassage, setLoadingPassage] = useState(false);
  const [completedPassages, setCompletedPassages] = useState<Set<string>>(new Set());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [textSize, setTextSize] = useState<number>(() => loadTextSize(18));

  useEffect(() => {
    loadReading(currentDate);
  }, [currentDate]);

  useEffect(() => {
    if (reading) {
      loadCompletedPassages();
      setSelectedPassage(null);
      setPassageText('');
    }
  }, [reading]);

  useEffect(() => {
    // Re-fetch passage when version changes
    if (selectedPassage) {
      const refetchPassage = async () => {
        setLoadingPassage(true);
        const results = await fetchReadingPassages(selectedPassage, version);
        if (results.length > 0) {
          setPassageText(results[0].text);
        }
        setLoadingPassage(false);
      };
      refetchPassage();
    }
  }, [version]);

  async function loadReading(date: Date) {
    setLoading(true);
    const dateStr = date.toISOString().split('T')[0];
    console.log('Loading reading for date:', dateStr);

    const { data, error } = await supabase
      .from('reading_plan')
      .select('*')
      .eq('date', dateStr)
      .maybeSingle();

    if (error) {
      console.error('Error loading reading:', error);
    } else {
      console.log('Loaded reading data:', data);
      setReading(data);
    }

    setLoading(false);
  }

  function loadCompletedPassages() {
    if (!reading) return;

    // Load completed passages from localStorage
    const key = `completed_${reading.date}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        const passages = JSON.parse(stored);
        setCompletedPassages(new Set(passages));
      } catch (error) {
        console.error('Error loading completed passages from localStorage:', error);
        setCompletedPassages(new Set());
      }
    } else {
      setCompletedPassages(new Set());
    }
  }

  async function handlePassageClick(passage: string) {
    if (!reading) return;

    // Load the passage text
    setSelectedPassage(passage);
    setLoadingPassage(true);

    const results = await fetchReadingPassages(passage, version);
    if (results.length > 0) {
      setPassageText(results[0].text);
    }

    setLoadingPassage(false);

    // Mark as completed in localStorage
    if (!completedPassages.has(passage)) {
      const updated = new Set([...completedPassages, passage]);
      setCompletedPassages(updated);

      // Save to localStorage
      const key = `completed_${reading.date}`;
      localStorage.setItem(key, JSON.stringify([...updated]));
    }
  }

  function navigateDay(offset: number) {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + offset);
    setCurrentDate(newDate);
  }

  function goToToday() {
    setCurrentDate(getCSTDate());
  }

  function handleDateSelect(dateString: string) {
    const selectedDate = new Date(dateString + 'T00:00:00');
    setCurrentDate(selectedDate);
    setShowDatePicker(false);
  }

  function changeTextSize(size: number) {
    setTextSize(size);
    try { localStorage.setItem(TEXT_SIZE_KEY, String(size)); } catch { /* storage unavailable */ }
  }


  const expandBookName = (reference: string): string => {
    // Book name mapping for abbreviations
    const bookMappings: Record<string, string> = {
      'Gen': 'Genesis', 'Ex': 'Exodus', 'Exod': 'Exodus', 'Lev': 'Leviticus',
      'Num': 'Numbers', 'Deut': 'Deuteronomy', 'Josh': 'Joshua', 'Judg': 'Judges',
      '1 Sam': '1 Samuel', '2 Sam': '2 Samuel', '1 Kgs': '1 Kings', '2 Kgs': '2 Kings',
      '1 Chr': '1 Chronicles', '2 Chr': '2 Chronicles', 'Neh': 'Nehemiah',
      'Ps': 'Psalm', 'Prov': 'Proverbs', 'Eccl': 'Ecclesiastes', 'Ecc': 'Ecclesiastes',
      'Song': 'Song of Solomon', 'Isa': 'Isaiah', 'Jer': 'Jeremiah', 'Lam': 'Lamentations',
      'Ezek': 'Ezekiel', 'Ez': 'Ezekiel', 'Dan': 'Daniel', 'Hos': 'Hosea', 'Obad': 'Obadiah',
      'Jon': 'Jonah', 'Mic': 'Micah', 'Nah': 'Nahum', 'Hab': 'Habakkuk',
      'Zeph': 'Zephaniah', 'Hag': 'Haggai', 'Zech': 'Zechariah', 'Zec': 'Zechariah', 'Mal': 'Malachi',
      'Matt': 'Matthew', 'Mt': 'Matthew', 'Mk': 'Mark', 'Lk': 'Luke', 'Jn': 'John',
      'Rom': 'Romans', '1 Cor': '1 Corinthians', '2 Cor': '2 Corinthians',
      'Gal': 'Galatians', 'Eph': 'Ephesians', 'Phil': 'Philippians', 'Col': 'Colossians',
      '1 Thess': '1 Thessalonians', '2 Thess': '2 Thessalonians',
      '1 Tim': '1 Timothy', '2 Tim': '2 Timothy', 'Tit': 'Titus', 'Phlm': 'Philemon',
      'Heb': 'Hebrews', 'Jas': 'James', 'Jam': 'James', '1 Pet': '1 Peter',
      '2 Pet': '2 Peter', '1 Jn': '1 John', '2 Jn': '2 John', '3 Jn': '3 John',
      'Rev': 'Revelation'
    };

    // Try to match the book abbreviation at the start of the reference
    for (const [abbrev, fullName] of Object.entries(bookMappings)) {
      if (reference.startsWith(abbrev + ' ')) {
        return reference.replace(abbrev, fullName);
      }
    }

    return reference;
  };


  const isToday = currentDate.toDateString() === getCSTDate().toDateString();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-12 h-12 text-slate-400 animate-pulse mx-auto mb-4" />
          <p className="text-slate-600">Loading reading plan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-2 sm:px-4 py-6 sm:py-12">
        <header className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 mb-2">
            Daily Bible Reading
          </h1>
          <p className="text-slate-600">2026 Reading Plan</p>
        </header>

        <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl overflow-hidden mb-4 sm:mb-6">
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-3 sm:px-6 py-6 sm:py-8 text-white">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => navigateDay(-1)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Previous day"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="text-center flex-1">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <button
                    onClick={() => setShowDatePicker(!showDatePicker)}
                    className="p-1 hover:bg-white/10 rounded transition-colors"
                    aria-label="Select date"
                  >
                    <Calendar className="w-5 h-5" />
                  </button>
                  <span className={`text-sm font-medium uppercase ${version === 'HIN' ? 'tracking-normal' : 'tracking-wide'}`}>
                    {formatWeekday(currentDate, version)}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  {formatMonthDay(currentDate, version)}
                </h2>

                {showDatePicker && (
                  <div className="mt-4 inline-block">
                    <input
                      type="date"
                      value={currentDate.toISOString().split('T')[0]}
                      onChange={(e) => handleDateSelect(e.target.value)}
                      className="px-4 py-2 rounded-lg text-slate-900 font-medium"
                      max="2026-12-31"
                      min="2026-01-01"
                    />
                  </div>
                )}
              </div>

              <button
                onClick={() => navigateDay(1)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Next day"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {!isToday && (
              <div className="text-center">
                <button
                  onClick={goToToday}
                  className="text-sm px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                >
                  Go to Today
                </button>
              </div>
            )}
          </div>

          <div className="p-3 sm:p-8">
            {reading ? (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-slate-900">
                      Today's Reading
                    </h3>
                    <ShareButton
                      text={shareMessage(
                        version === 'ESV' || version === 'NIV' || version === 'NLT'
                          ? reading.reading
                          : reading.reading.split(';').map(p => localizeReference(expandBookName(p.trim()), version)).join('; '),
                        version
                      )}
                      url={`${window.location.origin}/${sharePathSegment(version) ? `?v=${sharePathSegment(version)}` : ''}`}
                    />
                  </div>
                  <div className="flex items-start gap-2 sm:gap-3">
                    <TextSizeControl size={textSize} onChange={changeTextSize} />
                    <VersionSelector
                      version={version}
                      onChange={setVersion}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-8">
                  {reading.reading.split(';').map((passage, index) => {
                    const trimmedPassage = passage.trim();
                    const isCompleted = completedPassages.has(trimmedPassage);
                    const isSelected = selectedPassage === trimmedPassage;

                    return (
                      <button
                        key={index}
                        onClick={() => handlePassageClick(trimmedPassage)}
                        className={`text-left px-5 py-4 rounded-xl border-2 transition-all flex items-center gap-3 group ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50 shadow-lg ring-2 ring-blue-200'
                            : isCompleted
                              ? 'border-green-300 hover:border-green-400 hover:bg-green-50'
                              : 'border-slate-200 hover:border-slate-400 hover:bg-slate-50'
                        }`}
                      >
                        <span className={`text-lg font-semibold whitespace-nowrap ${
                          isSelected ? 'text-blue-900' : isCompleted ? 'text-green-900' : 'text-slate-700 group-hover:text-slate-900'
                        }`}>
                          {shortReference(expandBookName(trimmedPassage), trimmedPassage, version)}
                        </span>
                        {isCompleted && (
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedPassage && (
                  <div className="border-t border-slate-200 pt-6">
                    {loadingPassage ? (
                      <div className="animate-pulse space-y-3">
                        <div className="h-4 bg-slate-100 rounded w-full"></div>
                        <div className="h-4 bg-slate-100 rounded w-full"></div>
                        <div className="h-4 bg-slate-100 rounded w-5/6"></div>
                      </div>
                    ) : (
                      <div className="bg-slate-50 rounded-xl p-4 sm:p-6">
                        <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 text-center">
                          {localizeReference(expandBookName(selectedPassage), version)}
                        </h4>
                        <div className="flex justify-center -mt-1 mb-4 empty:hidden">
                          <HindiScriptToggle version={version} onChange={setVersion} />
                        </div>
                        <div className="mx-auto">
                          <div className="text-slate-700 leading-relaxed" style={{ fontSize: `${textSize}px` }}>
                            {passageText.split('\n').map((verse, idx) => {
                              // Check for chapter headers
                              const chapterMatch = verse.match(/^CHAPTER (\d+)$/);
                              if (chapterMatch) {
                                const [, chapterNum] = chapterMatch;
                                return (
                                  <div key={idx} className="mt-6 mb-3 first:mt-0">
                                    <h5 className="text-2xl font-bold text-slate-900">
                                      {chapterLabel(version)} {chapterNum}
                                    </h5>
                                  </div>
                                );
                              }

                              // Check for verse lines
                              const verseMatch = verse.match(/^(\d+)\s+(.+)$/);
                              if (verseMatch) {
                                const [, number, text] = verseMatch;
                                return (
                                  <span key={idx}>
                                    <sup className="font-bold text-slate-900 mr-1">
                                      {number}
                                    </sup>
                                    {text}{' '}
                                  </span>
                                );
                              }
                              return verse ? <span key={idx}>{verse} </span> : null;
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600">
                  {currentDate.getDay() === 0 || currentDate.getDay() === 6
                    ? "Weekend: Catch-up and time with the Lord. If you're behind, catch up on this week's readings. If you're on track, pick a passage and spend time with the Lord in it."
                    : 'No reading scheduled for this date'}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl overflow-hidden p-3 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-slate-700" />
            Helpful Resources
          </h3>
          <p className="text-slate-600 text-center py-6 sm:py-8">
            Resource videos coming soon...
          </p>
        </div>
      </div>
    </div>
  );
}
