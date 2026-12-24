/**
 * Cyrillic-aware slug generation with transliteration.
 * Zero dependencies.
 */

const TRANSLIT = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z',
  и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh',
  щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};

/** Transliterate Cyrillic (and keep Latin/digits) — returns lowercase ASCII-safe string. */
export function transliterate(text) {
  return String(text)
    .toLowerCase()
    .replace(/ё/g, 'yo')
    .split('')
    .map((ch) => TRANSLIT[ch] ?? ch)
    .join('');
}

/**
 * Slugify any text: transliterate, lowercase, strip non-word chars, collapse dashes.
 * @example slugify('Щи да каша — пища наша') // 'schi-da-kasha-pischa-nasha'
 * @example slugify('Hello, World! 2026')     // 'hello-world-2026'
 */
export function slugify(text) {
  return transliterate(text)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '');
}
