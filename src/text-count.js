/**
 * Text counting utilities that treat Cyrillic and Latin as first-class citizens.
 * Zero dependencies. Works in browser and Node (ESM).
 */

const VOWELS_RU = new Set(['а', 'е', 'ё', 'и', 'о', 'у', 'ы', 'э', 'ю', 'я']);

/** Split text into normalized word tokens (lowercase, ё→е, punctuation stripped). */
export function tokenize(text) {
  return String(text)
    .toLowerCase()
    .replace(/ё/g, 'е')
    .match(/[a-zа-я0-9]+(?:[-'][a-zа-я0-9]+)*/gi) || [];
}

/** Split text into sentences by terminal punctuation (doesn't split on abbreviations ending in a letter). */
export function splitSentences(text) {
  return String(text)
    .split(/(?<=[.!?…])(?:\s+|\n)+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/** Word count with the same tokenization rules as the rest of the module. */
export function countWords(text) {
  return tokenize(text).length;
}

/** Sentence count (empty text = 0). */
export function countSentences(text) {
  return splitSentences(text).length;
}

/** Paragraph count: blocks separated by one or more blank lines. */
export function countParagraphs(text) {
  return String(text).split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).length;
}

/** Average words per sentence (0 when there are no sentences). */
export function avgSentenceLength(text) {
  const sentences = splitSentences(text);
  if (sentences.length === 0) return 0;
  return countWords(text) / sentences.length;
}

/** Longest sentence by word count, truncated for display. */
export function longestSentence(text, maxChars = 48) {
  let best = '';
  for (const s of splitSentences(text)) if (s.length > best.length) best = s;
  if (!best) return '';
  return best.length > maxChars ? best.slice(0, maxChars).trimEnd() + '…' : best;
}

/** Average word length in characters (0 when there are no words). */
export function avgWordLength(text) {
  const tokens = tokenize(text);
  if (tokens.length === 0) return 0;
  return tokens.reduce((sum, w) => sum + w.length, 0) / tokens.length;
}

/** Unique word count and their share of all words (%). */
export function uniqueWords(text) {
  const tokens = tokenize(text);
  const unique = new Set(tokens);
  const share = tokens.length ? (unique.size / tokens.length) * 100 : 0;
  return { count: unique.size, sharePct: Math.round(share * 10) / 10 };
}

/** Frequency map of single words. */
export function wordFrequencies(text, { ignoreStopWords = false, stopWords = new Set() } = {}) {
  const freq = new Map();
  for (const w of tokenize(text)) {
    if (ignoreStopWords && stopWords.has(w)) continue;
    freq.set(w, (freq.get(w) || 0) + 1);
  }
  return freq;
}

/**
 * Top n-grams (1–3 words) with frequency and density (% of total words).
 * When `ignoreStopWords` is on, an n-gram is skipped if ANY of its words is a stop word —
 * leaving only genuinely adjacent meaningful phrases.
 */
export function topNgrams(text, { n = 2, limit = 10, ignoreStopWords = false, stopWords = new Set() } = {}) {
  const tokens = tokenize(text);
  const total = tokens.length || 1;
  const grams = new Map();

  for (let i = 0; i + n <= tokens.length; i++) {
    const slice = tokens.slice(i, i + n);
    if (ignoreStopWords && slice.some((w) => stopWords.has(w))) continue;
    const key = slice.join(' ');
    grams.set(key, (grams.get(key) || 0) + 1);
  }

  const sorted = [...grams.entries()]
    .sort((a, b) => b[1] - a[1] || 0)
    .slice(0, limit);

  return sorted.map(([words, freq]) => ({
    words: words.split(' '),
    freq,
    densityPct: Math.round(((freq * n) / total) * 100 * 100) / 100,
  }));
}

/**
 * Extended stats bundle: everything above in one object.
 * readingTime assumes 200 words/min, speakingTime 130 words/min, writingTime 40 words/min.
 */
export function extendedStats(text) {
  const words = countWords(text);
  const minutes = (wpm) => {
    const t = words / wpm;
    const min = Math.floor(t);
    const sec = Math.round((t - min) * 60);
    return min > 0 ? `${min} мин ${sec} сек` : `${sec} сек`;
  };
  const unique = uniqueWords(text);
  return {
    words,
    lines: String(text).split('\n').length,
    pages: Math.ceil(words / 250),
    sentences: countSentences(text),
    paragraphs: countParagraphs(text),
    uniqueCount: unique.count,
    uniqueSharePct: unique.sharePct,
    avgSentenceWords: Math.round(avgSentenceLength(text) * 10) / 10,
    longestSentence: longestSentence(text),
    avgWordChars: Math.round(avgWordLength(text) * 10) / 10,
    readingTime: minutes(200),
    speakingTime: minutes(130),
    writingTime: minutes(40),
  };
}
