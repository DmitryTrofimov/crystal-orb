import { CardDivider } from "@/components/ui/card-divider";
import { ManaCost } from "@/components/ui/mana-cost";
import { OracleText } from "@/components/ui/oracle-text";

const flavorTextClassName = "mt-3 text-sm italic leading-relaxed whitespace-pre-wrap text-white/70";

type CardFaceDetailBlockProps = {
  name: string;
  manaCost: string;
  typeLine: string;
  oracleText: string;
  flavorText: string;
  className?: string;
  trailingDivider?: boolean;
};

export function CardFaceDetailBlock({
  name,
  manaCost,
  typeLine,
  oracleText,
  flavorText,
  className = "",
  trailingDivider = false,
}: CardFaceDetailBlockProps) {
  const hasName = name.trim().length > 0;
  const hasHeader = hasName || manaCost.trim().length > 0;
  const hasContent =
    hasHeader || typeLine.length > 0 || oracleText.length > 0 || flavorText.length > 0;

  if (!hasContent) {
    return null;
  }

  return (
    <div className={className}>
      {hasHeader ? (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {hasName ? (
            <h3 className="font-display text-xl font-semibold text-white">{name}</h3>
          ) : null}
          <ManaCost manaCost={manaCost} className="mt-0" />
        </div>
      ) : null}
      {typeLine ? (
        <>
          <p className="mt-2 font-display text-base text-white">{typeLine}</p>
          <CardDivider />
        </>
      ) : null}
      {oracleText ? <OracleText text={oracleText} /> : null}
      {flavorText ? <p className={flavorTextClassName}>{flavorText}</p> : null}
      {trailingDivider && (oracleText || flavorText) ? <CardDivider /> : null}
    </div>
  );
}