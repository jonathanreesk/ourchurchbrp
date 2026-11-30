import { BibleVersion } from '../types';

const HINDI_SCRIPT_KEY = 'hindi-script';

export function isHindi(version: BibleVersion): boolean {
  return version === 'HIN' || version === 'HINR';
}

/** The Hindi script the reader used last: Devanagari (HIN) or Roman (HINR). */
export function preferredHindiVersion(): BibleVersion {
  try {
    if (localStorage.getItem(HINDI_SCRIPT_KEY) === 'HINR') return 'HINR';
  } catch { /* storage unavailable */ }
  return 'HIN';
}

interface HindiScriptToggleProps {
  version: BibleVersion;
  onChange: (version: BibleVersion) => void;
}

/**
 * Small अ / A switch shown above the Hindi text to flip between
 * Devanagari and Roman script. Only rendered while Hindi is selected.
 */
export function HindiScriptToggle({ version, onChange }: HindiScriptToggleProps) {
  if (!isHindi(version)) return null;

  function pick(v: BibleVersion) {
    try { localStorage.setItem(HINDI_SCRIPT_KEY, v); } catch { /* storage unavailable */ }
    onChange(v);
  }

  const options: { v: BibleVersion; label: string; title: string }[] = [
    { v: 'HIN', label: 'अ', title: 'Hindi script (Devanagari)' },
    { v: 'HINR', label: 'A', title: 'Roman script' },
  ];

  return (
    <div
      role="group"
      aria-label="Hindi script"
      className="inline-flex items-center rounded-full border border-slate-200 bg-white p-0.5 shadow-sm"
    >
      {options.map(o => (
        <button
          key={o.v}
          onClick={() => pick(o.v)}
          title={o.title}
          aria-label={o.title}
          aria-pressed={version === o.v}
          className={`w-8 h-7 rounded-full text-sm font-semibold transition-colors ${
            version === o.v ? 'bg-slate-800 text-white' : 'text-slate-500 hover:bg-slate-100'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
