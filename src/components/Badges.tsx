import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { badges } from "@/data/mock";

export default function Badges() {
  const navigate = useNavigate();
  // 只显示已解锁的徽章
  const unlockedBadges = badges.filter((b) => b.unlocked);

  return (
    <section className="animate-fade-up px-5" style={{ animationDelay: "140ms" }}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-foreground">成就徽章</h2>
        <button
          type="button"
          onClick={() => navigate("/achievements")}
          className="flex items-center gap-0.5 text-xs font-semibold text-primary transition-opacity hover:opacity-70"
        >
          更多
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="no-scrollbar flex gap-4 overflow-x-auto pb-1">
        {unlockedBadges.map((badge) => (
          <button
            key={badge.id}
            type="button"
            onClick={() => navigate(`/achievement/${badge.id}`)}
            className="flex shrink-0 flex-col items-center gap-1.5 focus:outline-none"
          >
            <div
              className={cn(
                "flex h-[56px] w-[56px] items-center justify-center rounded-full text-2xl",
              )}
              style={{
                background: badge.gradient,
                boxShadow: "0 3px 12px rgba(79,110,247,0.35)",
              }}
            >
              {badge.emoji}
            </div>
            <span className="whitespace-nowrap text-[10px] font-bold text-foreground">
              {badge.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
