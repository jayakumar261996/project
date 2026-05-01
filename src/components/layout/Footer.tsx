import { Link } from "react-router-dom";
import { siteData } from "../../config/siteData";

export default function Footer() {
  return (
   <footer className="bg-[var(--surface-alt)] border-t border-[rgba(var(--accent-rgb),0.1)]">
  <div className="max-w-7xl mx-auto px-6 py-16">

    {/* TOP GRID */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12 items-start">

      {/* BRAND */}
      <div className="md:col-span-2 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-soft)] flex items-center justify-center shrink-0">
            <span className="text-[var(--bg)] font-black">✝</span>
          </div>

          <div>
            <p className="text-white font-bold font-[Cinzel,serif] text-base leading-tight">
              {siteData.church.name}
            </p>
            <p className="text-[var(--accent)] text-[10px] tracking-[0.2em] uppercase">
              India
            </p>
          </div>
        </div>

        <p className="text-white/40 text-sm leading-relaxed max-w-sm">
          {siteData.footer.tagline}
        </p>

        <div className="flex gap-3 mt-2 flex-wrap">
          {siteData.contact.socials.map((s) => (
            <a
              key={s.platform}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              title={s.platform}
              className="w-9 h-9 rounded border border-[#c9a84c]/20 flex items-center justify-center text-[#c9a84c]/60 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors text-sm"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* QUICK LINKS */}
      <div className="flex flex-col">
        <p className="text-[#c9a84c] text-xs tracking-[0.2em] uppercase font-medium mb-5">
          Quick Links
        </p>

        <ul className="space-y-3">
          {siteData.nav.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className="text-white/50 hover:text-white text-sm transition-colors"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* CONTACT */}
      <div className="flex flex-col">
        <p className="text-[#c9a84c] text-xs tracking-[0.2em] uppercase font-medium mb-5">
          Contact
        </p>

        <ul className="space-y-3">
          {siteData.contact.details.slice(0, 3).map((d) => (
            <li key={d.label} className="flex gap-3 items-start">
              <span className="text-[#c9a84c] text-xs mt-1 shrink-0">
                {d.icon}
              </span>
              <span className="text-white/50 text-xs leading-relaxed">
                {d.value}
              </span>
            </li>
          ))}
        </ul>
      </div>

    </div>

    {/* BOTTOM BAR */}
    <div className="border-t border-[#c9a84c]/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">

      <p className="text-white/30 text-xs">
        {siteData.footer.copyright}
      </p>

      <div className="flex flex-wrap justify-center md:justify-end gap-6">
        {siteData.footer.links.map((l) => (
          <Link
            key={l.label}
            to={l.path}
            className="text-white/30 hover:text-white/60 text-xs transition-colors"
          >
            {l.label}
          </Link>
        ))}
      </div>

    </div>
  </div>
</footer>
  );
}