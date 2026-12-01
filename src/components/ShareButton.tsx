import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

interface ShareButtonProps {
  /** Message to share, already in the reader's language. */
  text: string;
  /** Link to share (opens the app in the same language). */
  url: string;
  dark?: boolean;
}

/**
 * Opens the phone's share sheet with today's reading and a link to the app.
 * Where sharing isn't supported (most desktops), copies the link instead.
 */
export function ShareButton({ text, url, dark = false }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    if (navigator.share) {
      try {
        // Link on its own line under the message (WhatsApp otherwise runs them together)
        await navigator.share({ title: 'BRP 2026', text: `${text}\n\n${url}` });
      } catch { /* user closed the share sheet */ }
      return;
    }

    try {
      await navigator.clipboard.writeText(`${text}\n\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable */ }
  }

  const Icon = copied ? Check : Share2;
  return (
    <button
      onClick={handleShare}
      aria-label="Share"
      title={copied ? 'Link copied' : 'Share'}
      className={`flex items-center gap-1 rounded transition-colors ${
        dark ? 'p-1.5 hover:bg-white/10' : 'px-2.5 py-1.5 border border-slate-300 rounded-lg hover:bg-slate-100'
      }`}
    >
      <Icon className={dark ? 'w-3.5 h-3.5 text-white/60' : 'w-4 h-4 text-slate-700'} />
      <span className={dark ? 'hidden sm:inline text-xs text-white/50' : 'text-sm text-slate-700'}>
        {copied ? 'Copied' : 'Share'}
      </span>
    </button>
  );
}
