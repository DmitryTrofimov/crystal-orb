import { z } from "zod";
import { SCRYFALL_HEADERS } from "@/lib/scryfall/http";

const setsResponseSchema = z.object({
  data: z.array(
    z.object({
      code: z.string(),
      icon_svg_uri: z.url(),
    }),
  ),
});

let iconMapPromise: Promise<ReadonlyMap<string, string>> | null = null;

export function loadSetIconMap(): Promise<ReadonlyMap<string, string>> {
  if (!iconMapPromise) {
    iconMapPromise = (async () => {
      const response = await fetch("https://api.scryfall.com/sets", {
        headers: SCRYFALL_HEADERS,
      });
      if (!response.ok) {
        throw new Error(`Scryfall sets failed (${response.status})`);
      }

      const parsed = setsResponseSchema.parse(await response.json());
      return new Map(parsed.data.map((set) => [set.code.toLowerCase(), set.icon_svg_uri]));
    })().catch((error: unknown) => {
      iconMapPromise = null;
      throw error;
    });
  }

  return iconMapPromise;
}

export function resolveSetIconUrl(code: string, iconMap: ReadonlyMap<string, string> | null): string {
  const normalized = code.trim().toLowerCase();
  const fromCatalog = iconMap?.get(normalized);
  if (fromCatalog) {
    return fromCatalog;
  }

  return `https://svgs.scryfall.io/sets/${encodeURIComponent(normalized)}.svg`;
}