import { CardDivider } from "@/components/ui/card-divider";
import { SetIcon } from "@/components/ui/set-icon";
import { GlassPanel } from "@/components/ui/glass-panel";
import { CardIllustration } from "@/features/card-details/components/card-illustration";
import { CardFaceDetailBlock } from "@/features/card-details/components/card-face-detail-block";
import { CardLegalities } from "@/features/card-details/components/card-legalities";
import { CardRelatedParts } from "@/features/card-details/components/card-related-parts";
import { flavorTextClassName } from "@/features/card-details/lib/card-detail-styles";
import type { CardDetail, FaceStatDisplay } from "@/features/card-details/types";

const faceStatClassName = "font-display text-base text-white";

function FaceStatLine({ stat }: { stat: FaceStatDisplay }) {
  return (
    <p className={faceStatClassName}>
      {stat.label ? `${stat.label}: ${stat.value}` : stat.value}
    </p>
  );
}

type CardDetailsViewProps = {
  card: CardDetail;
};

const cardFaceNameClassName = "font-display text-xl font-semibold text-white";
const setIconClassName =
  "size-6 shrink-0 object-contain [filter:invert(55%)_sepia(60%)_saturate(600%)_hue-rotate(210deg)]";

export function CardDetailsView({ card }: CardDetailsViewProps) {
  const frontImageUrl = card.imageUrl?.trim() ? card.imageUrl : null;
  const frontFace = card.faces.find((face) => face.faceIndex === 0);
  const secondFace = card.faces.find((face) => face.faceIndex === 1);
  const backImageUrl = secondFace?.imageUrl?.trim() ? secondFace.imageUrl : null;
  const imageFrameClassName = frontImageUrl
    ? "border border-violet-400/20 bg-black/35 shadow-[0_0_40px_rgba(88,28,135,0.15)] backdrop-blur-md"
    : "border border-dashed border-violet-400/30 bg-black/25";

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-3">
      <div className="mx-auto w-full max-w-[17rem] shrink-0 self-start lg:mx-0 lg:w-[17rem]">
        <CardIllustration
          frontImageUrl={frontImageUrl}
          frontAlt={frontFace?.name ?? card.name}
          backImageUrl={backImageUrl}
          backAlt={secondFace?.name ?? card.name}
          frameClassName={imageFrameClassName}
        />
        {card.artist !== "-" ? (
          <p className={`mt-2 pr-4 text-right whitespace-pre-wrap ${flavorTextClassName}`}>
            {card.artist}
          </p>
        ) : null}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 lg:flex-row lg:items-stretch">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <GlassPanel className="border-violet-400/20 p-4">
            <CardFaceDetailBlock
              name={card.displayName}
              manaCost={card.manaCost}
              typeLine={card.typeLine}
              oracleText={card.oracleText}
              flavorText={card.flavorText}
            />
            <CardDivider />
            {card.faceStat ? (
              <div className="mt-3 text-left">
                <FaceStatLine stat={card.faceStat} />
              </div>
            ) : null}
            {card.faceStat || secondFace ? <CardDivider /> : null}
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
                    <div className="mt-3 text-left">
                      <FaceStatLine stat={secondFace.faceStat} />
                    </div>
                    <CardDivider />
                  </>
                ) : null}
              </>
            ) : null}
          </GlassPanel>
        </div>
        <GlassPanel className="min-h-32 min-w-0 flex-1 border-violet-400/20 p-4 lg:min-h-0">
          <h3 className={`min-w-0 max-w-full break-words ${cardFaceNameClassName}`}>
            <SetIcon
              code={card.setCode}
              className={`${setIconClassName} mr-2 inline-block max-w-full align-[-0.2em]`}
            />
            {card.setName} ({card.setCode.toUpperCase()})
          </h3>
          <p className="mt-1 font-display text-base text-white">
            #{card.collectorNumber} · {card.rarity} · {card.lang} · {card.finishes}
          </p>
          <CardDivider />
          <div className="mt-3">
            <CardLegalities legalities={card.legalities} />
          </div>
          {card.relatedParts.length > 0 ? (
            <div className="mt-3">
              <CardRelatedParts parts={card.relatedParts} />
            </div>
          ) : null}
        </GlassPanel>
      </div>
    </div>
  );
}
