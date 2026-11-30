import { useEffect, useRef, useState } from 'react';
import { Type } from 'lucide-react';

export const MIN_TEXT_SIZE = 14;
export const MAX_TEXT_SIZE = 32;
const POPOVER_WIDTH = 224;

interface TextSizeControlProps {
  /** Reading text size in pixels. */
  size: number;
  onChange: (size: number) => void;
  dark?: boolean;
}

/**
 * A single "Aa" button that opens a small popover with a horizontal slider
 * (like a volume bar) for adjusting the reading text size.
 */
export function TextSizeControl({ size, onChange, dark = false }: TextSizeControlProps) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Place the popover under the button, clamped so it never runs off-screen.
  useEffect(() => {
    if (!open) return;
    function place() {
      const r = buttonRef.current?.getBoundingClientRect();
      if (!r) return;
      const left = Math.min(Math.max(8, r.left), window.innerWidth - POPOVER_WIDTH - 8);
      setPos({ top: r.bottom + 8, left: Math.max(8, left) });
    }
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open]);

  // Close when tapping/clicking anywhere outside the control.
  useEffect(() => {
    if (!open) return;
    function handle(e: MouseEvent | TouchEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handle);
    document.addEventListener('touchstart', handle);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', handle);
      document.removeEventListener('touchstart', handle);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pct = ((size - MIN_TEXT_SIZE) / (MAX_TEXT_SIZE - MIN_TEXT_SIZE)) * 100;

  return (
    <div ref={ref} className="relative">
      <button
        ref={buttonRef}
        onClick={() => setOpen(o => !o)}
        aria-label="Text size"
        aria-expanded={open}
        title="Text size"
        className={`flex items-center rounded-md transition-colors ${
          dark
            ? `p-1.5 border border-white/15 ${open ? 'bg-white/15' : 'hover:bg-white/10'}`
            : `p-2 border border-slate-300 rounded-lg ${open ? 'bg-slate-100' : 'hover:bg-slate-100'}`
        }`}
      >
        <Type className={dark ? 'w-3.5 h-3.5 text-white/60' : 'w-5 h-5 text-slate-700'} />
      </button>

      {open && pos && (
        <div
          style={{ top: pos.top, left: pos.left, width: POPOVER_WIDTH }}
          className={`fixed z-50 rounded-xl shadow-xl px-3 py-3 flex items-center gap-2.5 ${
            dark ? 'bg-slate-800 border border-white/15' : 'bg-white border border-slate-200'
          }`}
        >
          <button
            onClick={() => onChange(Math.max(MIN_TEXT_SIZE, size - 1))}
            aria-label="Smaller text"
            className={`font-semibold leading-none text-xs px-1 ${dark ? 'text-white/70' : 'text-slate-600'}`}
          >
            A
          </button>
          <input
            type="range"
            min={MIN_TEXT_SIZE}
            max={MAX_TEXT_SIZE}
            step={1}
            value={size}
            onChange={e => onChange(Number(e.target.value))}
            aria-label="Text size"
            className="flex-1 h-1.5 rounded-full appearance-none cursor-pointer accent-blue-500"
            style={{
              background: `linear-gradient(to right, rgb(59 130 246) ${pct}%, ${
                dark ? 'rgba(255,255,255,0.2)' : 'rgb(226 232 240)'
              } ${pct}%)`,
            }}
          />
          <button
            onClick={() => onChange(Math.min(MAX_TEXT_SIZE, size + 1))}
            aria-label="Larger text"
            className={`font-semibold leading-none text-lg px-1 ${dark ? 'text-white/70' : 'text-slate-600'}`}
          >
            A
          </button>
        </div>
      )}
    </div>
  );
}
