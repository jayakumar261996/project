import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { siteData } from "../config/siteData";
import Section, { SectionTitle } from "../components/common/Section";

export function HeroSection() {
  const { hero } = siteData.home;
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${hero.backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/85 to-[#0a0a0f]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />

      {/* Decorative */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-[#c9a84c]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-[#c9a84c]/3 blur-2xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="text-[#c9a84c] text-xs tracking-[0.4em] uppercase mb-6 font-medium animate-fade-in">
            {siteData.church.name} · {siteData.church.tagline}
          </p>
          <h1 className="text-5xl md:text-7xl font-black text-white font-[Cinzel,serif] leading-[1.05] mb-6">
            {hero.title}
            <span className="block text-[#c9a84c]">{hero.highlight}</span>
          </h1>
          <p className="text-white/50 text-base md:text-lg leading-relaxed mb-10 max-w-lg">
            {hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              className="bg-[#c9a84c] hover:bg-[#f0d080] text-[#0a0a0f] font-bold text-xs tracking-widest uppercase px-8 py-5 rounded-none shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-shadow"
            >
              <Link to="/watch">{hero.cta}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/20 text-white hover:bg-white/5 hover:border-white/40 font-medium text-xs tracking-widest uppercase px-8 py-5 rounded-none bg-transparent"
            >
              <Link to="/prayer">{hero.ctaSecondary}</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#c9a84c]" />
        <span className="text-[#c9a84c] text-[10px] tracking-[0.3em] uppercase">Scroll</span>
      </div>
    </section>
  );
}

export function ServiceTimesSection() {
  const { serviceTimes } = siteData.home;
  return (
    <section className="bg-[#0a0a0f] border-y border-[#c9a84c]/10">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-1">Join Us</p>
            <p className="text-white font-bold font-[Cinzel,serif] text-xl">Sunday Services</p>
          </div>
          <div className="flex flex-wrap gap-4">
            {serviceTimes.map((s) => (
              <div
                key={s.session}
                className="text-center px-5 py-3 border border-[#c9a84c]/15 bg-[#c9a84c]/3 min-w-[130px]"
              >
                <p className="text-[#c9a84c] text-[10px] tracking-widest uppercase mb-1">{s.session}</p>
                <p className="text-white font-semibold text-sm">{s.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatsSection() {
  const { stats } = siteData.home;
  return (
    <Section className="bg-[#07070c]">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="text-center py-10 border border-[#c9a84c]/8 bg-[#0a0a0f] hover:bg-[#c9a84c]/3 transition-colors"
          >
            <p className="text-4xl md:text-5xl font-black text-[#c9a84c] font-[Cinzel,serif] mb-2">
              {stat.value}
            </p>
            <p className="text-white/30 text-xs tracking-widest uppercase">{stat.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function MinistriesSection() {
  const { ministries } = siteData.home;
  return (
    <Section className="bg-[#0a0a0f]">
      <SectionTitle
        label="Our Ministries"
        title="Reaching the World"
        subtitle="Through television, global outreach, and intercessory prayer, we carry the Gospel to every corner of the earth."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ministries.map((m) => (
          <div
            key={m.title}
            className="bg-[#0d0d18] overflow-hidden flex flex-col h-full"
          >
            {/* Image */}
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={m.image}
                alt={m.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* CENTERED CONTENT */}
            <div className="p-6 flex flex-col items-center text-center flex-grow justify-center">
              <div className="text-2xl mb-3">{m.icon}</div>

              <h3 className="text-white font-bold font-[Cinzel,serif] text-lg mb-2">
                {m.title}
              </h3>

              <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                {m.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function TestimonialsSection() {
  const { testimonials } = siteData.home;
  return (
    <Section className="bg-[#07070c]">
  <SectionTitle
    label="Testimonies"
    title="Lives Changed"
    subtitle="Real stories from people whose lives have been transformed by the power of God through this ministry."
    center
  />

  {/* CENTER GRID */}
  <div className="flex justify-center">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">

      {testimonials.map((t) => (
        <Card
          key={t.name}
          className="bg-[#0d0d18] border border-white/5 hover:border-[#c9a84c]/20 transition-colors rounded-none"
        >
          {/* CENTER CONTENT */}
          <CardContent className="p-6 flex flex-col items-center text-center">

            <p className="text-[#c9a84c] text-3xl mb-4 leading-none">"</p>

            <p className="text-white/60 text-sm leading-relaxed mb-6 italic max-w-xs">
              {t.text}
            </p>

            <div className="flex flex-col items-center gap-2">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-10 h-10 rounded-full object-cover border border-[#c9a84c]/20"
              />

              <p className="text-white text-sm font-semibold">{t.name}</p>
              <p className="text-white/30 text-xs">{t.location}</p>
            </div>

          </CardContent>
        </Card>
      ))}

    </div>
  </div>
</Section>
  );
}

export function CtaBanner() {
  return (
    <section className="bg-[#c9a84c] py-16 md:py-20 px-6">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">

        {/* Label */}
        <p className="text-[#0a0a0f]/60 text-xs tracking-[0.3em] uppercase mb-4">
          Partner With Us
        </p>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-black text-[#0a0a0f] font-[Cinzel,serif] mb-4 leading-tight">
          Support the Mission
        </h2>

        {/* Description */}
        <p className="text-[#0a0a0f]/70 text-sm md:text-base leading-relaxed mb-10 max-w-xl">
          Your generosity helps us broadcast the Gospel to millions every month across 17 languages and hundreds of television programs.
        </p>

        {/* Button */}
        <Button
          asChild
          className="bg-[#0a0a0f] hover:bg-[#12121f] text-white font-bold text-xs tracking-widest uppercase px-6 py-3 md:py-4 rounded-none mt-2"
        >
          <Link to="/sponsor">Give Now</Link>
        </Button>

      </div>
    </section>
  );
}