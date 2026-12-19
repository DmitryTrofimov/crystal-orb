"use client";

import { RefreshCcw } from "lucide-react";
import NextImage from "next/image";
import { useState } from "react";

type CardIllustrationProps = {
  frontImageUrl: string | null;
  frontAlt: string;
  backImageUrl: string | null;
  backAlt: string;
  frameClassName: string;
};

export function CardIllustration({
  frontImageUrl,
  frontAlt,
  backImageUrl,
  backAlt,
  frameClassName,
}: CardIllustrationProps) {
  const canFlip = Boolean(backImageUrl?.trim());
  const [showBack, setShowBack] = useState(false);

  const displayUrl = showBack && backImageUrl ? backImageUrl : frontImageUrl;
  const displayAlt = showBack ? backAlt : frontAlt;

  return (
    <div
      className={`relative aspect-[5/7] w-full overflow-hidden rounded-2xl ${frameClassName}`}
    >
      {displayUrl ? (
        <NextImage
          src={displayUrl}
          alt={displayAlt}
          fill
          sizes="(min-width: 1024px) 17rem, 100vw"
          unoptimized
          priority
          className="object-contain"
        />
      ) : null}
      {canFlip ? (
        <button
          type="button"
          aria-label="Show other face"
          onClick={() => setShowBack((value) => !value)}
          className="absolute top-11 right-7 z-10 flex size-9 items-center justify-center rounded-full border border-violet-400/30 bg-violet-950/75 text-violet-100 shadow-[0_0_16px_rgba(139,92,246,0.25)] backdrop-blur-sm transition hover:border-violet-300/50 hover:bg-violet-900/80"
        >
          <RefreshCcw className="size-4" strokeWidth={2} />
        </button>
      ) : null}
    </div>
  );
}