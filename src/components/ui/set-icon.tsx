"use client";

import NextImage from "next/image";
import { useEffect, useState } from "react";
import { loadSetIconMap, resolveSetIconUrl } from "@/lib/scryfall/set-icons";

const defaultClassName =
  "size-5 shrink-0 object-contain [filter:invert(55%)_sepia(60%)_saturate(600%)_hue-rotate(210deg)]";

type SetIconProps = {
  code: string;
  className?: string;
};

export function SetIcon({ code, className = defaultClassName }: SetIconProps) {
  const [src, setSrc] = useState(() => resolveSetIconUrl(code, null));

  useEffect(() => {
    let cancelled = false;

    void loadSetIconMap()
      .then((iconMap) => {
        if (!cancelled) {
          setSrc(resolveSetIconUrl(code, iconMap));
        }
      })
      .catch(() => {
        // Keep the CDN fallback URL when the catalog request fails.
      });

    return () => {
      cancelled = true;
    };
  }, [code]);

  return (
    <NextImage src={src} alt="" width={20} height={20} unoptimized className={className} />
  );
}