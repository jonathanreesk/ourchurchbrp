import { BibleVersion } from '../types';
import { isHindi, preferredHindiVersion } from './HindiScriptToggle';

interface VersionSelectorProps {
  version: BibleVersion;
  onChange: (version: BibleVersion) => void;
}

const VERSION_INFO: Record<BibleVersion, { label: string; title: string }> = {
  ESV: { label: 'ESV', title: 'English Standard Version' },
  NIV: { label: 'NIV', title: 'New International Version' },
  NLT: { label: 'NLT', title: 'New Living Translation' },
  AYT: { label: 'AYT', title: 'Alkitab Yang Terbuka (Indonesian)' },
  HIN: { label: 'HIN', title: 'Hindi Bible (switch between Hindi and Roman script above the text)' },
  HINR: { label: 'HIN-R', title: 'Hindi Bible (Roman script)' },
};

export function VersionSelector({ version, onChange }: VersionSelectorProps) {
  const versions: BibleVersion[] = ['ESV', 'NIV', 'NLT', 'AYT', 'HIN'];
  // Romanized Hindi shares the HIN button; the script is switched inside the reading text.
  const selected: BibleVersion = isHindi(version) ? 'HIN' : version;

  return (
    <div className="flex flex-wrap gap-1.5 sm:gap-2">
      {versions.map((v) => (
        <button
          key={v}
          onClick={() => {
            if (v === 'HIN') { if (!isHindi(version)) onChange(preferredHindiVersion()); }
            else onChange(v);
          }}
          title={VERSION_INFO[v].title}
          aria-pressed={selected === v}
          className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg text-sm sm:text-base font-medium transition-all ${
            selected === v
              ? 'bg-slate-800 text-white shadow-md'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {VERSION_INFO[v].label}
        </button>
      ))}
    </div>
  );
}
