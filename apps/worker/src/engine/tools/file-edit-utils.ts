import { createTwoFilesPatch } from "diff";

/**
 * Normalize curly/smart quotes to straight quotes.
 */
export function normalizeQuotes(str: string): string {
  return str
    .replace(/[\u2018\u2019]/g, "'") // smart single quotes
    .replace(/[\u201C\u201D]/g, '"'); // smart double quotes
}

/**
 * Strip trailing whitespace from each line.
 */
export function stripTrailingWhitespace(str: string): string {
  return str
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n");
}

/**
 * Find the actual occurrence of a search string in file content.
 * Tries exact match first, then fuzzy (normalized quotes, stripped whitespace).
 * Returns { index, matchedText } or null if not found.
 */
export function findActualString(
  content: string,
  search: string,
  replaceAll: boolean = false
): { index: number; matchedText: string } | null {
  // 1. Exact match
  const exactIdx = content.indexOf(search);
  if (exactIdx !== -1) {
    return { index: exactIdx, matchedText: search };
  }

  // 2. Normalized quotes match
  const normalizedContent = normalizeQuotes(content);
  const normalizedSearch = normalizeQuotes(search);
  const quotesIdx = normalizedContent.indexOf(normalizedSearch);
  if (quotesIdx !== -1) {
    // Extract the original text at that position
    const originalText = content.substring(
      quotesIdx,
      quotesIdx + normalizedSearch.length
    );
    return { index: quotesIdx, matchedText: originalText };
  }

  // 3. Stripped whitespace match
  const strippedContent = stripTrailingWhitespace(content);
  const strippedSearch = stripTrailingWhitespace(search);
  const strippedIdx = strippedContent.indexOf(strippedSearch);
  if (strippedIdx !== -1) {
    // Map back to original content position
    // Since we only stripped trailing whitespace, character positions
    // for non-whitespace content remain the same up to each line end
    const originalText = content.substring(
      strippedIdx,
      strippedIdx + strippedSearch.length
    );
    return { index: strippedIdx, matchedText: originalText };
  }

  return null;
}

/**
 * Count occurrences of a substring in content.
 */
export function countOccurrences(content: string, search: string): number {
  let count = 0;
  let pos = 0;
  while ((pos = content.indexOf(search, pos)) !== -1) {
    count++;
    pos += search.length;
  }
  return count;
}

/**
 * Generate a unified diff string between old and new content.
 */
export function generatePatch(
  filePath: string,
  oldContent: string,
  newContent: string
): string {
  const patch = createTwoFilesPatch(
    `a/${filePath}`,
    `b/${filePath}`,
    oldContent,
    newContent,
    "",
    "",
    { context: 3 }
  );
  return patch;
}

/**
 * Get a context snippet around a position in the file for error messages.
 * Shows 5 lines around the target line.
 */
export function getContextSnippet(
  content: string,
  searchStr: string
): string {
  const lines = content.split("\n");
  const totalLines = lines.length;

  // Try to find partial match to show context
  const searchFirstLine = searchStr.split("\n")[0].trim();
  let bestLineIdx = -1;
  let bestScore = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Simple substring match scoring
    if (line.includes(searchFirstLine.slice(0, 20))) {
      const score = searchFirstLine.length;
      if (score > bestScore) {
        bestScore = score;
        bestLineIdx = i;
      }
    }
  }

  if (bestLineIdx === -1) {
    // No partial match found, show file summary
    return `File has ${totalLines} lines. Could not find a similar section.`;
  }

  const start = Math.max(0, bestLineIdx - 2);
  const end = Math.min(totalLines, bestLineIdx + 3);
  const snippet = lines
    .slice(start, end)
    .map((line, i) => `${start + i + 1}\t${line}`)
    .join("\n");

  return `Nearest match around line ${bestLineIdx + 1}:\n\n${snippet}`;
}
