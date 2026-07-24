import {
  BookOpen,
  CheckCircle,
  Mic,
  Calendar,
  type LucideIcon,
} from "lucide-react";
import { learningStats } from "@/data/mock";

const iconMap: Record<string, LucideIcon> = {
  "book-open": BookOpen,
  "check-circle": CheckCircle,
  mic: Mic,
  calendar: Calendar,
};

const colorConfig = {
  blue: {
    bgGradient: "linear-gradient(135deg, rgba(79,110,247,0.1) 0%, rgba(79,110,247,0.04) 100%)",
    border: "rgba(79,110,247,0.12)",
    iconBg: "rgba(79,110,247,0.12)",
    color: "#4F6EF7",
  },
  green: {
    bgGradient: "linear-gradient(135deg, rgba(107,203,119,0.1) 0%, rgba(107,203,119,0.04) 100%)",
    border: "rgba(107,203,119,0.12)",
    iconBg: "rgba(107,203,119,0.12)",
    color: "#6BCB77",
  },
  coral: {
    bgGradient: "linear-gradient(135deg, rgba(255,107,107,0.1) 0%, rgba(255,107,107,0.04) 100%)",
    border: "rgba(255,107,107,0.12)",
    iconBg: "rgba(255,107,107,0.12)",
    color: "#FF6B6B",
  },
  purple: {
    bgGradient: "linear-gradient(135deg, rgba(155,114,242,0.1) 0%, rgba(155,114,242,0.04) 100%)",
    border: "rgba(155,114,242,0.12)",
    iconBg: "rgba(155,114,242,0.12)",
    color: "#9B72F2",
  },
} as const;

export default function StatsGrid() {
  return (
    <section className="animate-fade-up px-5" style={{ animationDelay: "80ms" }}>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {learningStats.cards.map((card) => {
          const cfg = colorConfig[card.color as keyof typeof colorConfig];
          const Icon = iconMap[card.iconKey];
          return (
            <div
              key={card.id}
              className="flex flex-col rounded-[16px] p-4"
              style={{ background: cfg.bgGradient, border: `1px solid ${cfg.border}` }}
            >
              <div
                className="mb-2 flex h-9 w-9 items-center justify-center rounded-[10px]"
                style={{ background: cfg.iconBg }}
              >
                <Icon className="h-[18px] w-[18px]" style={{ color: cfg.color }} />
              </div>
              <span className="font-display text-[22px] font-bold leading-none text-foreground">
                {card.value}
              </span>
              <span className="mt-0.5 text-xs font-semibold text-muted-foreground">
                {card.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
