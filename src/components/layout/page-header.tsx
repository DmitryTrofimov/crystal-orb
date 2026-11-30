type PageHeaderProps = {
  title: string;
  subtitle: string;
};

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header>
      <div>
        <h1 className="font-display text-3xl font-semibold text-white md:text-4xl">
          {title}
        </h1>
        <p className="mt-1 text-sm text-white/55">{subtitle}</p>
      </div>
    </header>
  );
}