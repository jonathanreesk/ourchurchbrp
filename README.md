# Our Church BRP

A Bible reading plan application with ESV, NIV, and NLT translations.

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Features

- Daily Bible reading plan
- Three translations: ESV, NIV, NLT
- Track completed readings
- Calendar navigation
- Nicely formatted verses with verse numbers

## Bible Translations

The Bible translations (ESV, NIV, NLT, the Indonesian AYT, Hindi HIN, and romanized Hindi HINR) are included as JSON files in `/public/bible/`. The English versions were generated from Bible Gateway using the [bible-translations](https://github.com/jadenzaleski/bible-translations) repository.

**Note:** ESV, NIV, and NLT are copyrighted translations. This repository includes them for personal, non-commercial, educational use only.
