import { defineConfig, type Plugin, type ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

/**
 * After a build, split each Bible (dist/bible/{VERSION}_bible.json) into one
 * small file per book (dist/bible/{VERSION}/{book}.json), so opening a passage
 * only downloads that book instead of the whole Bible. The full files are kept
 * (the audio function reads them). In dev the app falls back to the full files.
 */
function splitBibleByBook(): Plugin {
  let config: ResolvedConfig;
  return {
    name: 'split-bible-by-book',
    apply: 'build',
    configResolved(c) { config = c; },
    closeBundle() {
      const dir = path.resolve(config.root, config.build.outDir, 'bible');
      if (!fs.existsSync(dir)) return;
      for (const file of fs.readdirSync(dir)) {
        const m = file.match(/^(.+)_bible\.json$/);
        if (!m) continue;
        const bible = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
        const out = path.join(dir, m[1]);
        fs.mkdirSync(out, { recursive: true });
        for (const [book, chapters] of Object.entries(bible)) {
          const slug = book.toLowerCase().replace(/\s+/g, '_');
          fs.writeFileSync(path.join(out, `${slug}.json`), JSON.stringify(chapters));
        }
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), splitBibleByBook()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
