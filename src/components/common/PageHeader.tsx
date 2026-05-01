interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

export default function PageHeader({ title, subtitle, backgroundImage }: PageHeaderProps) {
  return (
    <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
      {backgroundImage && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[rgba(var(--bg-rgb),0.7)] to-[rgba(var(--bg-rgb),0.3)]" />
        </>
      )}
      {!backgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--bg)] to-[var(--surface-alt)]" />
      )}
      {/* decorative cross lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-[rgba(var(--accent-rgb),0.05)]" />
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[rgba(var(--accent-rgb),0.05)]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 pb-10 w-full">
        <p className="text-[var(--accent)] text-xs tracking-[0.3em] uppercase mb-2">
          Calvary Temple
        </p>
        <h1 className="text-3xl md:text-5xl font-black text-white font-[Cinzel,serif] leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/50 text-sm md:text-base mt-2 max-w-xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}