const mojibakeFixes: Array<[RegExp, string]> = [
  [/â|â€™/g, "'"],
  [/â|â€˜/g, "'"],
  [/â|â€œ/g, '"'],
  [/â|â€|â€ž/g, '"'],
  [/â|â€“/g, '-'],
  [/â|â€”/g, '-'],
  [/â¦|â€¦/g, '...'],
  [/â¢/g, '•'],
  [/â|â†’/g, '→'],
  [/â|â†/g, '←'],
  [/â/g, '✓'],
  [/â/g, '✓'],
  [/â/g, '×'],
  [/â¬|â‚¬/g, '€'],
  [/Â£/g, '£'],
  [/Ã©/g, 'é'],
  [/Ã¨/g, 'è'],
  [/Ãª/g, 'ê'],
  [/Ã«/g, 'ë'],
  [/Ã /g, 'à'],
  [/Ã¡/g, 'á'],
  [/Ã¢/g, 'â'],
  [/Ã¤/g, 'ä'],
  [/Ã£/g, 'ã'],
  [/Ã§/g, 'ç'],
  [/Ã´/g, 'ô'],
  [/Ã¶/g, 'ö'],
  [/Ã²/g, 'ò'],
  [/Ã³/g, 'ó'],
  [/Ã¹/g, 'ù'],
  [/Ãº/g, 'ú'],
  [/Ã»/g, 'û'],
  [/Ã¼/g, 'ü'],
  [/Ã®/g, 'î'],
  [/Ã¯/g, 'ï'],
  [/Ã­/g, 'í'],
  [/Ã‰/g, 'É'],
  [/Ãˆ/g, 'È'],
  [/ÃŠ/g, 'Ê'],
  [/Ã‡/g, 'Ç'],
  [/Ã–/g, 'Ö'],
  [/Ãœ/g, 'Ü'],
  [/Ã„/g, 'Ä'],
  [/ÃŸ/g, 'ß'],
  [/Ã—/g, '×'],
  [/Â·/g, '·'],
  [/Â©/g, '©'],
  [/Â®/g, '®'],
  [/Â/g, ''],
];

export function normalizeMojibake(value: string) {
  return mojibakeFixes.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), value);
}

export function sanitizePublicText(value: string, _locale?: string) {
  // Keep this function limited to encoding cleanup. IAPME has intentional public prices.
  return normalizeMojibake(value)
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function sanitizePublicHtml(html: string, _locale?: string) {
  return html
    .split(/(<[^>]+>)/g)
    .map((part) => (part.startsWith('<') ? part : sanitizePublicText(part)))
    .join('');
}
