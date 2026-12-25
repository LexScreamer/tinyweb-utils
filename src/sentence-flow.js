/**
 * Sentence-length flow: bucket sentences by word count and score the rhythm.
 * Zero dependencies, Cyrillic-aware tokenization.
 */

import { splitSentences } from './text-count.js';

export const FLOW_BUCKETS = [
  { maxWords: 5, label: 'short' },
  { maxWords: 10, label: 'standard' },
  { maxWords: 15, label: 'complex' },
  { maxWords: 20, label: 'long' },
  { maxWords: Infinity, label: 'very-long' },
];

/** Bucket sentences by word count. Buckets with zero sentences are omitted. */
export function analyzeFlow(text) {
  const sentences = splitSentences(text);
  const counts = new Map();
  for (const s of sentences) {
    const words = (s.match(/[a-zа-я0-9]+(?:[-'][a-zа-я0-9]+)*/gi) || []).length;
    const bucket = FLOW_BUCKETS.find((b) => words <= b.maxWords)?.label ?? 'very-long';
    counts.set(bucket, (counts.get(bucket) || 0) + 1);
  }
  return { sentenceCount: sentences.length, buckets: Object.fromEntries(counts) };
}
