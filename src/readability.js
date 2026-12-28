/**
 * Readability scoring: Flesch Reading Ease (EN) + Oborneva adaptation (RU).
 * Zero dependencies, Cyrillic-aware. Formulas match the tools on
 * toolboxpro.ru/tools/text-statistics (verified against the live implementation).
 */

const RU_VOWELS_RE = /[аеёиоуыэюя]/gi;
const WORD_RE = /[a-zа-я0-9]+(?:[-'][a-zа-я0-9]+)*/gi;
const SENTENCE_SPLIT_RE = /[.!?]+\s*/;

/** Russian syllable count = vowel count (min 1 per word). */
export function countRuSyllables(word) {
  const count = (word.toLowerCase().match(/[аеёиоуыэюя]/g) || []).length;
  return Math.max(1, count);
}

/**
 * Flesch Reading Ease adapted for Russian (Oborneva, 2006):
 *   F = 206.835 − 60.1 × syllablesPerWord − 1.3 × wordsPerSentence
 * Returns one decimal. Higher = easier (0–100 scale).
 */
export function fleschOborneva(avgSyllablesPerWord, wordsPerSentence) {
  const score = 206.835 - 60.1 * avgSyllablesPerWord - 1.3 * wordsPerSentence;
  return Math.round(score * 10) / 10;
}

/** Split text into sentences (by .!? with blank-part filtering). */
export function splitSentences(text) {
  return String(text).split(/[.!?]+\s*/).filter((s) => s.trim().length > 0);
}

/** Count words (Unicode letters/digits, hyphens and apostrophes inside allowed). */
export function countWords(text) {
  return (String(text).match(WORD_RE) || []).length;
}

/**
 * Full readability report for a text.
 * @returns {{ words: number, sentences: number, avgWordsPerSentence: number,
 *   avgSyllablesPerWord: number, fleschOborneva: number }}
 */
export function analyzeReadability(text) {
  const sentences = splitSentences(text);
  const words = String(text).match(WORD_RE) || [];
  const wordCount = words.length;
  const syllables = words.reduce((sum, w) => sum + countRuSyllables(w), 0);
  const avgSyllablesPerWord = wordCount ? Math.round((syllables / wordCount) * 100) / 100 : 0;
  const avgWordsPerSentence = sentences.length ? Math.round((wordCount / sentences.length) * 10) / 10 : 0;

  // Оборнева: работает на (слоги/слово, слова/предложение) — как в туле
  const score = sentences.length && wordCount
    ? fleschOborneva(avgSyllablesPerWord, avgWordsPerSentence)
    : 0;

  return {
    words: wordCount,
    sentences: sentences.length,
    avgWordsPerSentence,
    avgSyllablesPerWord,
    fleschOborneva: score,
  };
}
