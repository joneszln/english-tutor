import { TrendingUp } from "lucide-react";
import { weekData } from "@/data/mock";

const MAX_MINUTES = 50;
const MAX_HEIGHT = 110; // px

export default function WeekChart() {
  const total = weekData.reduce((sum, d) => sum + d.minutes, 0);

  return (
    <section
      className="animate-fade-up rounded-[16px] border border-border bg-card p-5"
      style={{ animationDelay: "200ms" }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-foreground">本周学习</h2>
        <span className="text-xs font-semibold text-muted-foreground">
          单位: 分钟
        </span>
      </div>
      <div className="flex h-[120px] items-end justify-between gap-2">
        {weekData.map((day, i) => {
          const height = Math.max(
            16,
            Math.round((day.minutes / MAX_MINUTES) * MAX_HEIGHT),
          );
          return (
            <div
              key={day.label}
              className="flex flex-1 flex-col items-center gap-1.5"
            >
              <div
                className="w-full origin-bottom animate-grow-bar rounded-t-[8px] rounded-b-[4px]"
                style={{
                  height: `${height}px`,
                  background: day.today
                    ? "linear-gradient(180deg, #4F6EF7, #9B72F2)"
                    : "var(--eng-muted)",
                  boxShadow: day.today
                    ? "0 2px 8px rgba(79,110,247,0.3)"
                    : undefined,
                  animationDelay: `${i * 60}ms`,
                }}
              />
              <span
                className={
                  day.today
                    ? "text-[10px] font-bold text-primary"
                    : "text-[10px] text-muted-foreground"
                }
              >
                {day.label}
              </span>
              <span
                className={
                  day.today
                    ? "text-[10px] font-bold text-primary"
                    : "text-[10px] font-semibold text-muted-foreground"
                }
              >
                {day.minutes}
              </span>
            </div>
          );
        })}
      </div>
      <div
        className="mt-4 flex items-center justify-center gap-2 pt-3"
        style={{ borderTop: "1px solid var(--eng-border)" }}
      >
        <TrendingUp className="h-4 w-4" style={{ color: "#6BCB77" }} />
        <span className="text-xs font-semibold text-muted-foreground">
          本周累计 <span className="font-bold text-foreground">{total}分钟</span>
        </span>
      </div>
    </section>
  );
}
