import { SetIcon } from "@/components/ui/set-icon";

type SetCodeProps = {
  code: string;
};

export function SetCode({ code }: SetCodeProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <SetIcon code={code} />
      <span className="tracking-wide text-violet-100 uppercase">{code}</span>
    </span>
  );
}
