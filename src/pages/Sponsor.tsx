import { siteData } from "../config/siteData";
import PageHeader from "../components/common/PageHeader";
import Section, { SectionTitle } from "../components/common/Section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Sponsor() {
  const { sponsor } = siteData;

  return (
    <>
      <PageHeader
        title={sponsor.hero.title}
        subtitle={sponsor.hero.subtitle}
        backgroundImage={sponsor.hero.backgroundImage}
      />

      {/* Mission statement */}
      <section className="bg-[#c9a84c] py-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#0a0a0f] font-black font-[Cinzel,serif] text-2xl md:text-3xl leading-snug">
            "Every gift, however small, helps carry the Gospel to one more soul."
          </p>
          <p className="text-[#0a0a0f]/50 text-sm mt-3">— Dr. P. Satish Kumar</p>
        </div>
      </section>

      {/* Impact tiers */}
      <Section className="bg-[#0a0a0f]">
        <SectionTitle
          label="Your Impact"
          title="See What Your Gift Does"
          subtitle="Every rupee sown into this ministry has an eternal impact."
          center
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1">
          {sponsor.impact.map((item, i) => (
            <div
              key={item.amount}
              className="p-8 border border-white/5 bg-[#0d0d18] hover:border-[#c9a84c]/30 transition-all text-center group hover:bg-[#c9a84c]/3"
            >
              <p className="text-[#c9a84c]/30 text-5xl font-black font-[Cinzel,serif] mb-4 group-hover:text-[#c9a84c]/50 transition-colors leading-none">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="text-2xl font-black text-[#c9a84c] font-[Cinzel,serif] mb-3">{item.amount}</p>
              <p className="text-white/40 text-sm leading-relaxed">{item.impact}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Giving methods */}
      <Section className="bg-[#07070c]">
        <SectionTitle
          label="Give Now"
          title="Ways to Donate"
          subtitle="Choose the method most convenient for you."
          center
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {sponsor.methods.map((method) => (
            <Card
              key={method.title}
              className="bg-[#0d0d18] border border-white/5 hover:border-[#c9a84c]/30 transition-all rounded-none"
            >
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-5">{method.icon}</div>
                <h3 className="text-white font-bold font-[Cinzel,serif] text-lg mb-3">{method.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-6">{method.details}</p>
                <Button
                  asChild
                  className="w-full bg-[#c9a84c] hover:bg-[#f0d080] text-[#0a0a0f] font-bold text-xs tracking-widest uppercase rounded-none"
                >
                  <a href={method.link} target="_blank" rel="noopener noreferrer">
                    {method.action}
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Donor testimonials */}
      <Section className="bg-[#0a0a0f]">
        <SectionTitle
          label="Partner Stories"
          title="What Our Partners Say"
          center
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {sponsor.testimonials.map((t) => (
            <Card
              key={t.name}
              className="bg-[#0d0d18] border border-white/5 rounded-none"
            >
              <CardContent className="p-6">
                <p className="text-[#c9a84c] text-3xl font-serif mb-3 leading-none">"</p>
                <p className="text-white/50 text-sm leading-relaxed italic mb-5">{t.text}</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-9 h-9 rounded-full object-cover border border-[#c9a84c]/20"
                  />
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Tax info */}
      <section className="bg-[#07070c] border-t border-[#c9a84c]/10 py-8 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-white/20 text-xs leading-relaxed">
            Calvary Temple is a registered religious trust. Donations may be eligible for tax exemption under Section 80G of the Income Tax Act. Please contact our office for a donation receipt.
          </p>
        </div>
      </section>
    </>
  );
}