import type { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export default function Section({ children, className = "", id }: SectionProps) {
  return (
    <section id={id} className={`py-20 px-6 ${className}`}>
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}

interface SectionTitleProps {
  label?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export function SectionTitle({ label, title, subtitle, center = false }: SectionTitleProps) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      {label && (
        <p className="text-[var(--accent)] text-xs tracking-[0.3em] uppercase mb-3 font-medium">
          {label}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-black text-white font-[Cinzel,serif] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-white/50 mt-3 text-sm md:text-base leading-relaxed ${center ? "max-w-2xl mx-auto" : "max-w-xl"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}