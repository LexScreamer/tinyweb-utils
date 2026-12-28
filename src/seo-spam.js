/**
 * SEO spam analysis: words occurring 3+ times count as "spam words",
 * their share of the text maps to a 3-level verdict (PR-CY style scale).
 * Stop-word lists: import from stop-words.js / stop-words-extended.js.
 * Zero dependencies.
 */

const WORD_RE = /[a-zа-я0-9]+(?:[-'][a-zа-я0-9]+)*/gi;

export function normalizeToken(word) {
  return word.toLowerCase().replace(/ё/g, 'е');
}

/** Verdict by spam share: <10% normal, 10–20% so-so, ≥20% spam (PR-CY style). */
export function seoSpamLevel(percent) {
  if (percent < 10) return 'normal';
  if (percent < 20) return 'so-so';
  return 'spam';
}

/**
 * @param {string} text source text
 * @param {Set<string>} [stopWords] optional stop-word set to exclude from core
 * @returns {{ totalWords: number, spamWords: number, spamPercent: number,
 *   spamLevel: string, semanticCore: Array<{word: string, count: number, sharePercent: number}>,
 *   mixedScriptWords: string[] }}
 */
export function analyzeSeo(text, stopWords) {
  const sw = stopWords || new Set();
  const tokens = String(text).match(WORD_RE) || [];
  const totalWords = tokens.length;
  if (totalWords === 0) {
    return { totalWords: 0, spamWords: 0, spamPercent: 0, spamLevel: 'normal', semanticCore: [], mixedScriptWords: [] };
  }

  const freq = new Map();
  const display = new Map();
  const mixedScriptWords = [];
  const mixedSeen = new Set();
  const latin = /[a-z]/i;
  const cyr = /[а-я]/i;

  for (const raw of tokens) {
    const key = normalizeToken(raw);
    freq.set(key, (freq.get(key) ?? 0) + 1);
    if (!display.has(key)) display.set(key, raw);
    if (!mixedSeen.has(key) && latin.test(raw) && cyr.test(raw)) {
      mixedSeen.add(key);
      mixedScriptWords.push(raw);
    }
  }

  let spamWords = 0;
  for (const [, count] of freq) if (count >= 3) spamWords += count;
  const spamPercent = Math.round((spamWords / totalWords) * 1000) / 10;
  const spamLevel = seoSpamLevel(spamPercent);

  const semanticCore = [...freq.entries()]
    .filter(([word, count]) => count >= 2 && !sw.has(word))
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 15)
    .map(([word, count]) => ({
      word,
      count,
      sharePercent: Math.round((count / totalWords) * 1000) / 10,
    }));

  return { totalWords, spamWords, spamPercent, spamLevel, semanticCore, mixedScriptWords };
}
