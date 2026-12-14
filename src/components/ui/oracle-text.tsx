"use client";

import NextImage from "next/image";
import { getManaSymbolUrl } from "@/lib/scryfall/assets";
import { singleDash } from "@/lib/text";

const oracleSymbolPattern = /(\{[^}]+\})/g;

type OracleTextProps = {
  text: string;
  className?: string;
};

export function OracleText({ text, className = "mt-3" }: OracleTextProps) {
  const normalized = singleDash(text.trim());
  if (!normalized) {
    return null;
  }

  return (
    <p
      className={`${className} text-sm leading-relaxed whitespace-pre-wrap text-white`}
    >
      {normalized.split(oracleSymbolPattern).map((part, index) => {
        const symbolMatch = part.match(/^\{([^}]+)\}$/);
        if (!symbolMatch) {
          return part;
        }

        return (
          <NextImage
            key={`${part}-${index}`}
            src={getManaSymbolUrl(symbolMatch[1])}
            alt={part}
            title={part}
            width={14}
            height={14}
            unoptimized
            loading="eager"
            className="mx-0.5 inline size-3.5 align-[-0.125em]"
          />
        );
      })}
    </p>
  );
}