import NextImage from "next/image";
import { getSetIconUrl } from "@/lib/scryfall/assets";

type SetCodeProps = {
  code: string;
};

export function SetCode({ code }: SetCodeProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <NextImage
        src={getSetIconUrl(code)}
        alt=""
        width={20}
        height={20}
        unoptimized
        className="size-5 shrink-0 object-contain [filter:invert(55%)_sepia(60%)_saturate(600%)_hue-rotate(210deg)]"
      />
      <span className="tracking-wide text-violet-100 uppercase">{code}</span>
    </span>
  );
}
