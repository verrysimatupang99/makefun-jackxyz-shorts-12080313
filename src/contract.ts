export const MAX_ENTRY_CHARACTERS = 280;

export function characterCount(text: string): number {
  return Array.from(text).length;
}

export function assertValidEntry(text: string): void {
  const characters = characterCount(text);
  if (characters < 1 || characters > MAX_ENTRY_CHARACTERS) {
    throw new Error(`entry.txt must contain 1..280 characters; got ${characters}`);
  }
  if (text.trim().length === 0) {
    throw new Error('entry.txt must not be only whitespace');
  }
  if (!text.isWellFormed()) {
    throw new Error('entry.txt must be well-formed Unicode text');
  }
}
