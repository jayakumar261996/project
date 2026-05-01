import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PrayerCardProps {
  id: string;
  title: string;
  icon: string;
  description: string;
  verse: string;
  color?: string;
}

const colorMap: Record<string, string> = {
  amber: "from-amber-500/10 border-amber-500/20 hover:border-amber-500/50",
  blue: "from-blue-500/10 border-blue-500/20 hover:border-blue-500/50",
  red: "from-red-500/10 border-red-500/20 hover:border-red-500/50",
  green: "from-green-500/10 border-green-500/20 hover:border-green-500/50",
  purple: "from-purple-500/10 border-purple-500/20 hover:border-purple-500/50",
  teal: "from-teal-500/10 border-teal-500/20 hover:border-teal-500/50",
  orange: "from-orange-500/10 border-orange-500/20 hover:border-orange-500/50",
  pink: "from-pink-500/10 border-pink-500/20 hover:border-pink-500/50",
};

const badgeColorMap: Record<string, string> = {
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  red: "bg-red-500/10 text-red-400 border-red-500/20",
  green: "bg-green-500/10 text-green-400 border-green-500/20",
  purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  teal: "bg-teal-500/10 text-teal-400 border-teal-500/20",
  orange: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  pink: "bg-pink-500/10 text-pink-400 border-pink-500/20",
};

export default function PrayerCard({ id, title, icon, description, verse, color = "amber" }: PrayerCardProps) {
  return (
    <Link to={`/prayer/${id}`}>
      <Card
        className={`bg-gradient-to-br ${colorMap[color] || colorMap.amber} bg-[var(--surface)] border transition-all duration-300 cursor-pointer group hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 rounded-none`}
      >
        <CardContent className="p-6">
          <div className="text-3xl mb-4">{icon}</div>
          <h3 className="text-white font-bold text-base mb-2 font-[Cinzel,serif] group-hover:text-[#c9a84c] transition-colors">
            {title}
          </h3>
          <p className="text-white/40 text-sm leading-relaxed mb-4">{description}</p>
          <Badge
            variant="outline"
            className={`text-[10px] tracking-wider ${badgeColorMap[color] || badgeColorMap.amber}`}
          >
            {verse}
          </Badge>
        </CardContent>
      </Card>
    </Link>
  );
}