import { NextResponse } from "next/server";

export type ScryfallLookupResponse = {
  name: string;
  mana_cost: string;
  type_line: string;
  oracle_text: string;
  raw: unknown;
};

async function fetchNormalizedCard(url: URL): Promise<Response> {
  const scryfallResponse = await fetch(url, {
    headers: {
      Accept: "application/json",
      "User-Agent": "CrystalOrb/0.1 (MTG scan MVP)",
    },
    next: { revalidate: 0 },
  });

  if (scryfallResponse.status === 404) {
    return NextResponse.json(
      { error: "Card not found in Scryfall for this name" },
      { status: 404 }
    );
  }

  if (!scryfallResponse.ok) {
    return NextResponse.json(
      { error: "Scryfall lookup failed" },
      { status: 502 }
    );
  }

  const raw = (await scryfallResponse.json()) as Record<string, unknown>;
  const face =
    Array.isArray(raw.card_faces) && raw.card_faces.length > 0
      ? (raw.card_faces[0] as Record<string, unknown>)
      : raw;

  const normalized: ScryfallLookupResponse = {
    name: String(face.name ?? raw.name ?? ""),
    mana_cost: String(face.mana_cost ?? raw.mana_cost ?? ""),
    type_line: String(face.type_line ?? raw.type_line ?? ""),
    oracle_text: String(face.oracle_text ?? raw.oracle_text ?? ""),
    raw,
  };

  return NextResponse.json(normalized);
}

export async function GET() {
  const url = new URL("https://api.scryfall.com/cards/random");
  return fetchNormalizedCard(url);
}