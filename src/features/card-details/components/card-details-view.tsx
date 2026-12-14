import NextImage from "next/image";
import { PageHeader } from "@/components/layout/page-header";
import { CardDivider } from "@/components/ui/card-divider";
import { GlassPanel } from "@/components/ui/glass-panel";
import { CardFaceDetailBlock } from "@/features/card-details/components/card-face-detail-block";
import type { CardDetail } from "@/features/card-details/types";

type CardDetailsViewProps = {
  card: CardDetail;
};

export function CardDetailsView({ card }: CardDetailsViewProps) {
  const imageUrl = card.imageUrl?.trim() ? card.imageUrl : null;
  const secondFace = card.faces.find((face) => face.faceIndex === 1);
  const imageFrameClassName = imageUrl
    ? "border border-violet-400/20 bg-black/35 shadow-[0_0_40px_rgba(88,28,135,0.15)] backdrop-blur-md"
    : "border border-dashed border-violet-400/30 bg-black/25";

  return (
    <>
      <PageHeader
        title={`${card.name} #${card.collectorNumber}`}
        titleClassName="font-display text-xl font-semibold text-white md:text-2xl"
      />
      <div className="grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-3">
        <div
          className={`relative mx-auto aspect-[5/7] w-full max-w-[17rem] self-start overflow-hidden rounded-2xl lg:mx-0 lg:w-[17rem] lg:shrink-0 ${imageFrameClassName}`}
        >
          {imageUrl ? (
            <NextImage
              src={imageUrl}
              alt={card.name}
              fill
              sizes="(min-width: 1024px) 17rem, 100vw"
              unoptimized
              priority
              className="object-contain"
            />
          ) : null}
        </div>
        <GlassPanel className="border-violet-400/20 p-4">
          <CardFaceDetailBlock
            name={card.displayName}
            manaCost={card.manaCost}
            typeLine={card.typeLine}
            oracleText={card.oracleText}
            flavorText={card.flavorText}
          />
          <CardDivider />
          <div className="flex items-center justify-between gap-4">
            <p className="font-display text-base text-white">{card.rarity}</p>
            {card.powerToughness ? (
              <p className="font-display text-base text-white">{card.powerToughness}</p>
            ) : null}
          </div>
          <CardDivider />
          {secondFace ? (
            <>
              <CardFaceDetailBlock
                className="mt-4"
                trailingDivider
                name={secondFace.name}
                manaCost={secondFace.manaCost}
                typeLine={secondFace.typeLine}
                oracleText={secondFace.oracleText}
                flavorText={secondFace.flavorText}
              />
              {secondFace.faceStat ? (
                <>
                  <div className="flex items-center justify-end gap-4">
                    <p className="font-display text-base text-white">{secondFace.faceStat}</p>
                  </div>
                  <CardDivider />
                </>
              ) : null}
            </>
          ) : null}
        </GlassPanel>
      </div>
    </>
  );
}