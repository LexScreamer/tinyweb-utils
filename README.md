# tinyweb-utils

Zero-dependency vanilla JS/ESM utilities for the browser and Node: text counting, slugify, CRC32, JWT decoding, URL encoding, stop-word lists.

No frameworks. No build step. Each module is a single self-contained file you can copy into any project — or import straight from the repo.

## Modules

| File | Exports | Notes |
|---|---|---|
| `src/text-count.js` | `countWords`, `countSentences`, `countParagraphs`, `topNgrams`, `extendedStats` | Word/sentence counting that works for Cyrillic and Latin; n-gram density with an optional stop-word filter |
| `src/slugify.js` | `slugify` | Cyrillic-aware slug generation with transliteration |
| `src/crc32.js` | `crc32` | Classic CRC32 for strings (UTF-8 bytes) |
| `src/jwt-decode.js` | `decodeJwt` | Decode JWT parts + verify expiry client-side (no signature verification — it's client-side by definition) |
| `src/url-utils.js` | `buildQuery`, `parseQuery`, `percentDecode` | Query-string helpers that don't confuse `+` with `%20` |
| `src/stop-words.js` | `RU_STOP_WORDS`, `EN_STOP_WORDS` | Core stop-word lists for text analysis |
| `src/readability.js` | `analyzeReadability`, `fleschOborneva`, `countRuSyllables` | Flesch Reading Ease EN + Oborneva adaptation RU, sentence/word metrics |
| `src/seo-spam.js` | `analyzeSeo`, `seoSpamLevel` | SEO spam share (3+ word repeats), semantic core, mixed-script detection |
| `src/stop-words-extended.js` | `RU_STOP_WORDS_EXTENDED`, `EN_STOP_WORDS_EXTENDED` | Extended lists (300+ words) for SEO text analysis |
| `src/highlight-phrases.js` | `highlightPhrases`, `parsePhrases`, `stemWord` | Highlight phrase occurrences in text: segments for rendering + per-phrase counts (exact/stem) |
| `src/sentence-flow.js` | `analyzeFlow` | Sentence-length buckets for rhythm analysis |

## Usage

```js
import { countWords, topNgrams } from './src/text-count.js';

countWords('Привет, мир!');            // 2
topNgrams('the cat sat on the mat the end', {
  n: 2,
  ignoreStopWords: true,               // drops 'the', 'on'
}).bigrams[0];                          // { words: ['cat','sat'], freq: 1, density: 16.67 }
```

```js
import { slugify } from './src/slugify.js';

slugify('Щи да каша — пища наша');     // 'schi-da-kasha-pischa-nasha'
```

## Design principles

- **Local-first**: every function runs synchronously in the browser or Node. No network calls, no telemetry, no tracking of the text you process.
- **Cyrillic is a first-class citizen**: tokenization, stemming-aware stop-word filtering and transliteration are built in, not bolted on.
- **One file, one job**: copy the file you need and move on.

## Related guides (RU)

Deep-dive guides behind these modules (Russian, on toolboxpro.ru):

- [Водность текста: как проверить и снизить](https://toolboxpro.ru/blog/voda-v-tekste/) — water/filler analysis, the stop-word lists power this module
- [Тошнота текста: академическая и классическая](https://toolboxpro.ru/blog/toshnota-teksta/) — spam/nausea metrics behind `seo-spam.js`
- [Читаемость текста: как проверить и улучшить](https://toolboxpro.ru/blog/chitayemost-teksta/) — the Flesch/Oborneva formulas in `readability.js`

## Used by

These functions power the text-analysis tools at [ToolBox Pro](https://toolboxpro.ru/) — a free catalog of 150+ browser-based utilities (no sign-up, files never leave your device).

## License

MIT
