import type { ReactNode } from "react";

type PageTitleProps = {
  title: ReactNode;
  subtitle?: string;
  titleClassName?: string;
};

const defaultTitleClassName = "font-display text-3xl font-semibold text-white md:text-4xl";

export function PageTitle({ title, subtitle, titleClassName }: PageTitleProps) {
  return (
    <div>
      <h1 className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${titleClassName ?? defaultTitleClassName}`}>
        {title}
      </h1>
      {subtitle ? <p className="mt-1 text-sm text-white/55">{subtitle}</p> : null}
    </div>
  );
}