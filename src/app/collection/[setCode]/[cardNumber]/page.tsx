import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CardDetailsView } from "@/features/card-details/components/card-details-view";
import { cardDetails } from "@/features/card-details/data/card-details";

async function CardDetailsContent({
  params,
}: Pick<PageProps<"/collection/[setCode]/[cardNumber]">, "params">) {
  const { setCode, cardNumber } = await params;
  const card = await cardDetails(setCode, cardNumber);
  if (card === null) {
    notFound();
  }

  return <CardDetailsView card={card} />;
}

export default function CardDetailsPage({
  params,
}: PageProps<"/collection/[setCode]/[cardNumber]">) {
  return (
    <Suspense fallback={<p className="text-sm text-violet-200/70">Loading card…</p>}>
      <CardDetailsContent params={params} />
    </Suspense>
  );
}
