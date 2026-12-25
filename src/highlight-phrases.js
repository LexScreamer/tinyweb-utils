/**
 * Highlight occurrences of phrases in text: returns segments for rendering
 * (text/exact/stem kinds), plus per-phrase counts with exact and stem-match totals.
 * Cyrillic-aware: ё→е normalization + light stemming for word-form matching.
 * Zero dependencies.
 */

const WORD_RE = /[a-zа-я0-9]+(?:[-'][a-zа-я0-9]+)*/gi;

export function normalizeToken(word) {
  return word.toLowerCase().replace(/ё/g, 'е');
}

const VOWELS = /[аеиоуыэюяaeiouy]/;
const CONSONANTS = /[бвгджзйклмнпрстфхцчшщbcdfghjklmnpqrstvwxz]/;

/** Light stem: chop common Russian adjective/verb endings (≥4 chars stem kept). */
export function stemWord(word) {
  return word.replace(
    /(ениями|ями|ами|иях|ах|ях|ой|ый|ий|ым|им|ом|ем|его|ого|ему|ому|ыми|ими|ая|яя|ое|ее|ые|ие|ь|у|ю|а|я|о|е|ы|и)$/,'',
  );
}

/** Stem match: same stem OR one is a prefix of the other (≥4 chars). */
export function stemMatch(a, b) {
  if (a === b) return true;
  if (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a))) return true;
  if (VOWELS.test(a[a.length - 1]) && CONSONANTS.test(b[b.length - 1]) && a.startsWith(b)) return true;
  return false;
}

/** Parse a raw phrase field: comma- or newline-separated, trimmed, deduped. */
export function parsePhrases(raw, limit = 20) {
  const out = [];
  const seen = new Set();
  for (const chunk of String(raw).split(/[,\n]/)) {
    const phrase = chunk.trim();
    if (!phrase || seen.has(phrase.toLowerCase())) continue;
    seen.add(phrase.toLowerCase());
    out.push(phrase);
    if (out.length >= limit) break;
  }
  return { phrases: out, total: out.length };
}

/**
 * @param {string} text source text
 * @param {string} phrasesRaw comma/newline-separated phrases
 * @returns {{ segments: Array<{text: string, kind: 'text'|'exact'|'stem', phrase?: string}>,
 *             phraseCounts: Array<{phrase: string, exact: number, stem: number}>,
 *             totalWords: number }}
 */
export function highlightPhrases(text, phrasesRaw) {
  const { phrases } = parsePhrases(phrasesRaw);
  if (phrases.length === 0) {
    return { segments: [{ text, kind: 'text' }], phraseCounts: [], totalWords: 0 };
  }

  const tokens = [...text.matchAll(WORD_RE)];
  const totalWords = tokens.length;
  if (totalWords === 0) {
    return { segments: [{ text, kind: 'text' }], phraseCounts: [], totalWords: 0 };
  }

  const norm = tokens.map((m) => normalizeToken(m[0]));

  const prepared = phrases
    .map((phrase) => {
      const words = phrase.split(' ');
      return { phrase, words, stems: words.map(stemWord) };
    })
    .sort((a, b) => b.words.length - a.words.length);

  const exactCount = new Map();
  const stemCount = new Map();
  const segments = [];
  let cursor = 0;
  let i = 0;

  outer: while (i < totalWords) {
    for (const phrase of prepared) {
      const n = phrase.words.length;
      if (i + n > totalWords) continue;
      let exact = true;
      let stem = true;
      for (let k = 0; k < n; k++) {
        if (norm[i + k] !== phrase.words[k]) exact = false;
        if (!stemMatch(norm[i + k], phrase.stems[k])) stem = false;
        if (!exact && !stem) break;
      }
      if (!exact && !stem) continue;
      const from = tokens[i].index ?? 0;
      const to = (tokens[i + n - 1].index ?? 0) + tokens[i + n - 1][0].length;
      if (from > cursor) segments.push({ text: text.slice(cursor, from), kind: 'text' });
      const kind = exact ? 'exact' : 'stem';
      segments.push({ text: text.slice(from, to), kind, phrase: phrase.phrase });
      cursor = to;
      const key = exact ? exactCount : stemCount;
      key.set(phrase.phrase, (key.get(phrase.phrase) ?? 0) + 1);
      i += n;
      continue outer;
    }
    i += 1;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor), kind: 'text' });

  const phraseCounts = phrases.map((phrase) => ({
    phrase,
    exact: exactCount.get(phrase) ?? 0,
    stem: stemCount.get(phrase) ?? 0,
  }));

  return { segments, phraseCounts, totalWords };
}
