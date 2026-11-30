import {
  getManaSymbolUrl,
  parseManaCostSymbols,
} from "@/lib/scryfall/assets";

type ManaCostProps = {
  manaCost: string;
  className?: string;
};

export function ManaCost({ manaCost, className = "mt-1" }: ManaCostProps) {
  const symbols = parseManaCostSymbols(manaCost);
  if (symbols.length === 0) {
    return null;
  }

  return (
    <div className={`${className} flex flex-wrap items-center gap-1.5`}>
      {symbols.map((symbol, index) => (
        <img
          key={`${symbol}-${index}`}
          src={getManaSymbolUrl(symbol)}
          alt={symbol}
          className="h-5 w-5"
        />
      ))}
    </div>
  );
}