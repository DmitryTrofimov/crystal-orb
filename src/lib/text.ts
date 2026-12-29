/** Normalize Unicode dashes/hyphens to a single ASCII hyphen (MTG type lines, oracle text, UI). */
export function singleDash(value: string): string {
  return value.replace(/[\u2010-\u2015\u2212-]+/g, "-");
}

export function capitalize(value: string): string {
  if (value.length === 0) {
    return value;
  }

  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function formatSnakeLabel(value: string): string {
  return value
    .split("_")
    .filter((part) => part.length > 0)
    .map((part) => capitalize(part))
    .join(" ");
}

/** Scryfall `lang` on printings (ISO 639-1 plus zhs, zht, etc.). */
const CARD_LANGUAGE_LABELS: Record<string, string> = {
  en: "English",
  es: "Spanish",
  fr: "French",
  de: "German",
  it: "Italian",
  pt: "Portuguese",
  ja: "Japanese",
  ko: "Korean",
  ru: "Russian",
  zhs: "Simplified Chinese",
  zht: "Traditional Chinese",
  he: "Hebrew",
  la: "Latin",
  grc: "Ancient Greek",
  ar: "Arabic",
  sa: "Sanskrit",
  ph: "Phyrexian",
  qya: "Quenya",
};

export function formatCardLanguage(lang: string): string {
  const code = lang.trim().toLowerCase();
  if (code.length === 0) {
    return "-";
  }

  return CARD_LANGUAGE_LABELS[code] ?? capitalize(code);
}
