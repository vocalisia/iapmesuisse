type Locale = 'fr' | 'de' | 'en' | 'it' | string;

const scopeByLocale: Record<string, string> = {
  fr: 'cadrage personnalisé',
  de: 'individueller Projektumfang',
  en: 'custom project scope',
  it: 'perimetro personalizzato',
};

const mixedAccessByLocale: Record<string, string> = {
  fr: 'mode mixte',
  de: 'gemischter Zugang',
  en: 'mixed access',
  it: 'accesso misto',
};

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

function scope(locale?: Locale) {
  return scopeByLocale[String(locale || 'fr')] || scopeByLocale.fr;
}

function mixedAccess(locale?: Locale) {
  return mixedAccessByLocale[String(locale || 'fr')] || mixedAccessByLocale.fr;
}

export function normalizeMojibake(value: string) {
  return mojibakeFixes.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), value);
}

type SanitizeOptions = { keepBareTerms?: boolean };

const perUnitRate =
  /^\D*\d[\d'’.,]*\s*(?:\/\s*\p{L}|(?:per|par|pro)\s+(?:month|mois|Monat|mese|user|utilisateur|utente|employee|Mitarbeit|channel|Kanal))/iu;

// A cell that opens with "From 25 (Starter plan)" or "Da 6 per canale" is a price too; "from 2025" is not.
const priceCell = /^(?:from|starts at|ab|da|a partir de)\s+(?!(?:19|20)\d\d\b)[\d'’.,]+\s*(?:\(|per\b|par\b|pro\b|$)/i;

export function sanitizePublicText(value: string, locale?: Locale, options: SanitizeOptions = {}) {
  const scoped = scope(locale);
  const keep = options.keepBareTerms === true;
  const startingAmount = new RegExp('\\b(?:à partir de|a partir de|from|starts at|ab|da)\\s+(?=(?:' + scoped + '|\\d))(?:[^.,;\\n)]|[.,](?=\\d))+', 'gi');
  const amount = String.raw`\d(?:[\d'’.,]|[ \u00a0\u202f](?=\d{3}(?:\D|$)))*`;
  const magnitude = String.raw`(?:\s*(?:milliards?|millions?|mio|Mia|bn|k|M)\b)?`;
  const period = String.raw`(?:\s*\/\s*(?:mois|month|jour|day|an|year|anno|mese))?`;

  return normalizeMojibake(value)
    .replace(/\bROI\s+(?:CHF|EUR|USD|GBP)\b/gi, 'ROI')
    .replace(/\bbudget\s+(?:CHF|EUR|USD|GBP)\b/gi, (match) => (keep ? match : scoped))
    .replace(new RegExp(String.raw`\b(?:CHF|EUR|USD|GBP)\s*${amount}${magnitude}${period}`, 'gi'), scoped)
    .replace(new RegExp(String.raw`\b${amount}${magnitude}\s*(?:CHF|EUR|USD|GBP|francs?|euros?|dollars?|pounds?)\b${period}`, 'gi'), scoped)
    .replace(new RegExp(String.raw`[€$£]\s*${amount}${magnitude}`, 'g'), scoped)
    .replace(new RegExp(String.raw`\b${amount}${magnitude}\s*[€$£]`, 'g'), scoped)
    .replace(/\b(?:CHF|EUR|USD|GBP)\b/gi, (match) => (keep ? match : scoped))
    .replace(/[€$£]/g, '')
    // "from/ab/da + number" is only a price with a removed amount or a per-unit rate; "from 2025" is a date.
    .replace(startingAmount, (match: string, offset: number, text: string) =>
      match.includes(scoped) ||
      perUnitRate.test(text.slice(offset, offset + 60)) ||
      (offset === 0 && priceCell.test(text))
        ? scoped
        : match
    )
    .replace(/\b(?:tarifs?|prix|pricing|prices?|preise|kosten|costi|tariffe)\b/gi, (match) => (keep ? match : scoped))
    .replace(/\bfreemium\b/gi, mixedAccess(locale))
    .replace(/\b(?:combien coûte|combien coute|how much does|what does .* cost|was kostet|quanto costa)\b/gi, (match) =>
      keep ? match : 'comment cadrer'
    )
    .replace(/\b(?:sur devis|quote within 24h|custom quote|offerte in 24h|preventivo in 24h)\b/gi, scoped)
    .replace(/\bplusieurs\s+milliers\s+de\s+francs?\b/gi, scoped)
    .replace(/\bquelques\s+francs?\b/gi, scoped)
    .replace(/\bseveral\s+thousand\s+francs?\b/gi, scoped)
    .replace(/\bfew\s+francs?\b/gi, scoped)
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** Titles and summaries: amounts stay hidden, but a lone "CHF" or words like "prix" or "Kosten" are kept. */
export function sanitizePublicMetaText(value: string, locale?: Locale) {
  return sanitizePublicText(value, locale, { keepBareTerms: true });
}

/** Cleans one piece of text but keeps the spaces around it, so words do not stick to bold text or links. */
function sanitizeKeepingSpaces(value: string, locale?: Locale, options: SanitizeOptions = {}) {
  const [, lead = '', core = '', tail = ''] = value.match(/^(\s*)([\s\S]*?)(\s*)$/) || [];
  return core ? lead + sanitizePublicText(core, locale, options) + tail : value;
}

export function sanitizePublicHtml(html: string, locale?: Locale, options: SanitizeOptions = {}) {
  let inPre = false;

  return html
    .split(/(<[^>]+>)/g)
    .map((part) => {
      if (part.startsWith('<')) {
        if (/^<pre\b/i.test(part)) inPre = true;
        else if (/^<\/pre/i.test(part)) inPre = false;
        return part;
      }
      // Code blocks are cleaned line by line so their line breaks and indentation survive.
      if (inPre) return part.split('\n').map((line) => sanitizeKeepingSpaces(line, locale, options)).join('\n');
      return sanitizeKeepingSpaces(part, locale, options);
    })
    .join('');
}
