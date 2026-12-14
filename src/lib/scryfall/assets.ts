export function parseManaCostSymbols(manaCost: string): string[] {
  const matches = manaCost.match(/\{([^}]+)\}/g);
  if (!matches) {
    return [];
  }
  return matches.map((token) => token.slice(1, -1));
}

export function getSetIconUrl(code: string): string {
  return `https://svgs.scryfall.io/sets/${encodeURIComponent(code.toLowerCase())}.svg`;
}

export function getManaSymbolUrl(symbol: string): string {
  const filename = symbol.replaceAll("/", "");
  return `https://svgs.scryfall.io/card-symbols/${encodeURIComponent(filename)}.svg`;
}
