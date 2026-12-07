/**
 * Patterns that pick "the X principle" / "rule of X" phrases out of lesson text
 * for flashcards.
 *
 * Keep every word part unambiguous. With the `i` flag, the old `[A-Z]?[a-z]+`
 * could split each word two ways, so a long run of words with no "principle"
 * after it took 2^words steps: the Composting module froze the page (and the
 * server rendering it). `[a-z]+` matches exactly the same words in linear time.
 */
export function principlePatterns(): RegExp[] {
  return [
    /(?:the\s+)?([a-z]{2,}(?:\s+[a-z]+)*)\s+(?:principle|rule|law|method|technique|approach)/gi,
    /(?:principle|rule|law)\s+of\s+([a-z]{2,}(?:\s+[a-z]+)*)/gi,
  ]
}
