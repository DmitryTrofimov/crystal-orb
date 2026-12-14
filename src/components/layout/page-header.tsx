type PageHeaderProps = {
  title: string;
  subtitle?: string;
  titleClassName?: string;
};

const defaultTitleClassName = "font-display text-3xl font-semibold text-white md:text-4xl";

export function PageHeader({ title, subtitle, titleClassName }: PageHeaderProps) {
  return (
    <header>
      <h1 className={titleClassName ?? defaultTitleClassName}>{title}</h1>
      {subtitle ? <p className="mt-1 text-sm text-white/55">{subtitle}</p> : null}
    </header>
  );
}
