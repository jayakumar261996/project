import { siteData } from "../config/siteData";
import PageHeader from "../components/common/PageHeader";
import Section, { SectionTitle } from "../components/common/Section";
import SermonCard from "../components/cards/SermonCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Watch() {
  const { watch } = siteData;

  return (
    <>
      <PageHeader
        title={watch.hero.title}
        subtitle={watch.hero.subtitle}
        backgroundImage={watch.hero.backgroundImage}
      />

      {/* Live Player */}
      <Section className="bg-[#07070c]">
        <div className="text-center mb-8">
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-2">Stream</p>
          <h2 className="text-3xl font-black text-white font-[Cinzel,serif]">Live & On Demand</h2>
        </div>
        <div className="relative aspect-video bg-[#0d0d18] border border-white/5 overflow-hidden">
          <iframe
            src={watch.liveEmbedUrl}
            title="Calvary Temple Live Stream"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
          {/* Fallback / decorative overlay shown when embed fails */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-0">
            <div className="text-6xl mb-4">✝</div>
            <p className="text-white/40 text-sm">Live stream will appear here</p>
          </div>
        </div>
        <div className="flex justify-center mt-6">
          <Button
            asChild
            className="bg-[#c9a84c] hover:bg-[#f0d080] text-[#0a0a0f] font-bold text-xs tracking-widest uppercase px-8 rounded-none"
          >
            <a href={watch.youtubeChannelUrl} target="_blank" rel="noopener noreferrer">
              Subscribe on YouTube
            </a>
          </Button>
        </div>
      </Section>

      {/* TV Channels */}
      <Section className="bg-[#0a0a0f]">
        <SectionTitle
          label="Calvary Swaram"
          title="On Air Channels"
          subtitle="Watch Dr. Satish Kumar's teachings daily on these satellite channels."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-1">
          {watch.channels.map((ch) => (
            <div
              key={ch.name}
              className="p-5 border border-white/5 bg-[#0d0d18] hover:border-[#c9a84c]/30 hover:bg-[#c9a84c]/3 transition-all text-center group"
            >
              <div className="w-10 h-10 rounded-full bg-[#c9a84c]/10 border border-[#c9a84c]/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-[#c9a84c]/20 transition-colors">
                <span className="text-[#c9a84c] text-sm font-bold">{ch.name[0]}</span>
              </div>
              <p className="text-white font-semibold text-sm mb-1">{ch.name}</p>
              <p className="text-white/30 text-xs mb-2">{ch.language}</p>
              <Badge variant="outline" className="text-[9px] text-[#c9a84c]/60 border-[#c9a84c]/15 tracking-wide">
                {ch.time}
              </Badge>
            </div>
          ))}
        </div>
      </Section>

      {/* Recent Sermons */}
      <Section className="bg-[#07070c]">
        <SectionTitle
          label="Sermons"
          title="Recent Messages"
          subtitle="Watch, listen, and be transformed by the Word of God."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {watch.recentSermons.map((sermon) => (
            <SermonCard key={sermon.id} {...sermon} />
          ))}
        </div>
      </Section>
    </>
  );
}