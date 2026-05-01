import { siteData } from "../config/siteData";
import PageHeader from "../components/common/PageHeader";
import Section, { SectionTitle } from "../components/common/Section";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const { about } = siteData;

  return (
    <>
      <PageHeader
        title={about.hero.title}
        subtitle={about.hero.subtitle}
        backgroundImage={about.hero.backgroundImage}
      />

      {/* Pastor Section */}
      <Section className="bg-[#0a0a0f]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={about.pastor.image}
                alt={about.pastor.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-[#c9a84c]/30" />
            <div className="absolute -top-4 -left-4 w-20 h-20 border border-[#c9a84c]/15" />
          </div>
          <div>
            <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-3">Senior Pastor</p>
            <h2 className="text-3xl md:text-4xl font-black text-white font-[Cinzel,serif] mb-2">
              {about.pastor.name}
            </h2>
            <p className="text-[#c9a84c]/70 text-sm mb-6 tracking-wider">{about.pastor.title}</p>
            <div className="space-y-4">
              {about.pastor.bio.split("\n\n").map((para, i) => (
                <p key={i} className="text-white/50 text-sm leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Timeline */}
      <Section className="bg-[#07070c]">
        <SectionTitle
          label="Our Journey"
          title="20 Years of Grace"
          subtitle="A timeline of God's faithfulness through this ministry."
        />
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-[#c9a84c]/15" />
          <div className="space-y-10">
            {about.history.map((item, i) => (
              <div
                key={item.year}
                className={`relative flex gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className="flex-1 hidden md:block" />
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 top-4 w-3 h-3 rounded-full bg-[#c9a84c] -translate-x-1/2 shadow-lg shadow-amber-500/30" />
                <div className="flex-1 pl-12 md:pl-0">
                  <Card className="bg-[#0d0d18] border border-white/5 hover:border-[#c9a84c]/20 transition-colors rounded-none">
                    <CardContent className="p-5">
                      <p className="text-[#c9a84c] text-xs tracking-widest mb-2 font-mono">
                        {item.year}
                      </p>
                      <h3 className="text-white font-bold mb-1 font-[Cinzel,serif]">{item.title}</h3>
                      <p className="text-white/40 text-sm">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Beliefs */}
      <Section className="bg-[#0a0a0f]">
        <SectionTitle
          label="What We Believe"
          title="Our Core Beliefs"
          subtitle="Founded on the unchanging Word of God."
          center
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {about.beliefs.map((b, i) => (
            <div
              key={b.title}
              className="p-6 border border-white/5 bg-[#0d0d18] hover:border-[#c9a84c]/20 hover:bg-[#c9a84c]/2 transition-all group"
            >
              <p className="text-[#c9a84c]/30 text-4xl font-black font-[Cinzel,serif] mb-3 leading-none">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="text-white font-bold mb-2 group-hover:text-[#c9a84c] transition-colors font-[Cinzel,serif]">
                {b.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}