// Words that Third Chair does not use in the text people read: README, docs, and the site.
// The language test checks the files; the browser test checks the rendered page.

export const BANNED: RegExp[] = [
  /\bbets?\b/i,
  /\bbetting\b/i,
  /\bwagers?\b/i,
  /\bstak(e|es|ed|ing)\b/i,
  /\bprizes?\b/i,
  /\bpurses?\b/i,
  /\bpayouts?\b/i,
  /\bget paid\b/i,
  /\bwin(s|ner|ners|ning)?\b/i,
  /\bhands?\b/i,
  /\bsettle(s|d|ment|ments)?\b/i,
  /\bgames?\b/i,
  /\bgambl\w*/i,
  /\bodds\b/i,
];

/** Every banned word found in `text`, in the form it appears there. */
export function findBanned(text: string): string[] {
  const found: string[] = [];
  for (const pattern of BANNED) {
    const match = pattern.exec(text);
    if (match) found.push(match[0]);
  }
  return found;
}
