import Link from "next/link";
import { CardDivider } from "@/components/ui/card-divider";
import { violetPillClassName } from "@/components/ui/violet-pill";
import type { RelatedCardPart } from "@/features/card-details/types";

type CardRelatedPartsProps = {
  parts: RelatedCardPart[];
};

function relatedPartLabel(part: RelatedCardPart): string {
  return part.component === "token" ? `${part.name} Token` : part.name;
}

export function CardRelatedParts({ parts }: CardRelatedPartsProps) {
  if (parts.length === 0) {
    return null;
  }

  return (
    <div>
      <p className="font-display text-base text-white">Related Cards</p>
      <ul className="mt-2 flex w-full flex-wrap items-center gap-2 text-sm">
        {parts.map((part) => {
          const label = relatedPartLabel(part);
          const pillClassName = `inline-flex ${violetPillClassName} text-violet-50`;

          return (
            <li key={`${part.relatedCardId}-${part.name}`}>
              {part.href ? (
                <Link href={part.href} className={`${pillClassName} transition hover:text-violet-100`}>
                  {label}
                </Link>
              ) : (
                <span className={pillClassName}>{label}</span>
              )}
            </li>
          );
        })}
      </ul>
      <CardDivider />
    </div>
  );
}
