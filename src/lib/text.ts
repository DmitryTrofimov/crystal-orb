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
