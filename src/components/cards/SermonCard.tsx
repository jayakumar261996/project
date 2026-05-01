import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Clock } from "lucide-react";

interface SermonCardProps {
  id: string;
  title: string;
  pastor: string;
  date: string;
  duration: string;
  thumbnail: string;
  youtubeId: string;
}

export default function SermonCard({
  title,
  pastor,
  date,
  duration,
  thumbnail,
  youtubeId,
}: SermonCardProps) {
  return (
    <Card className="bg-[#0d0d18] border border-white/5 hover:border-[#c9a84c]/30 transition-all duration-300 overflow-hidden group rounded-none hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30">
      <div className="relative overflow-hidden aspect-video">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
          <a
            href={`https://www.youtube.com/watch?v=${youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-[#c9a84c] flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <Play size={18} className="text-[#0a0a0f] fill-current ml-0.5" />
          </a>
        </div>
        <div className="absolute bottom-2 right-2">
          <Badge className="bg-black/70 text-white/80 border-0 text-[10px] flex items-center gap-1">
            <Clock size={10} /> {duration}
          </Badge>
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="text-white font-bold text-sm leading-snug mb-2 group-hover:text-[#c9a84c] transition-colors font-[Cinzel,serif]">
          {title}
        </h3>
        <p className="text-white/40 text-xs mb-1">{pastor}</p>
        <p className="text-white/25 text-xs">{date}</p>
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="mt-3 w-full text-[#c9a84c] hover:text-[#f0d080] hover:bg-[#c9a84c]/5 text-xs tracking-widest uppercase rounded-none border border-[#c9a84c]/20 hover:border-[#c9a84c]/50 h-8 p-0"
        >
          <a
            href={`https://www.youtube.com/watch?v=${youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch Sermon
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}