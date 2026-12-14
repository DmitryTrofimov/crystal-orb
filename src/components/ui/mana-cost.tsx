import NextImage from "next/image";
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
    <div className={`${className} flex flex-nowrap items-center gap-1.5`}>
      {symbols.map((symbol, index) => (
        <NextImage
          key={`${symbol}-${index}`}
          src={getManaSymbolUrl(symbol)}
          alt={symbol}
          width={20}
          height={20}
          unoptimized
          loading="eager"
          className="size-5 shrink-0"
        />
      ))}
    </div>
  );
}
