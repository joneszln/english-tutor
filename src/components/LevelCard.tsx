import { Clock } from "lucide-react";
import { learningStats } from "@/data/mock";

export default function LevelCard() {
  const { level, levelTitle, streak, totalHours, currentXp, maxXp } = learningStats;
  const percent = Math.round((currentXp / maxXp) * 100);
  const remaining = maxXp - currentXp;

  return (
    <section
      className="relative animate-fade-up overflow-hidden rounded-[20px] px-5 pt-5 pb-6"
      style={{
        background:
          "linear-gradient(135deg, #4F6EF7 0%, #9B72F2 50%, #FF6B9D 100%)",
      }}
    >
      {/* 装饰星点 */}
      <span className="absolute top-3 right-4 text-xs leading-none text-white/30">
        ✦
      </span>
      <span className="absolute top-8 right-12 text-[10px] leading-none text-white/20">
        ✦
      </span>

      <div className="flex items-start gap-4">
        <div
          className="flex h-[72px] w-[72px] shrink-0 flex-col items-center justify-center rounded-full text-white shadow-lg"
          style={{
            background: "linear-gradient(145deg, #FFD93D 0%, #FF9F43 100%)",
            boxShadow: "0 4px 20px rgba(255,217,61,0.4)",
          }}
        >
          <span className="text-[10px] font-bold uppercase tracking-wide leading-none text-yellow-900/60">
            Lv
          </span>
          <span className="font-display text-[28px] font-bold leading-none">
            {level}
          </span>
        </div>
        <div className="flex-1 pt-1">
          <p className="text-xs font-semibold text-white/80">{levelTitle}</p>
          <div className="mt-2 flex items-center gap-3">
            <div className="flex items-center gap-1">
              <span className="text-base leading-none">🔥</span>
              <span className="text-xs font-bold text-white">连续{streak}天</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-white/70" />
              <span className="text-xs font-semibold text-white/80">
                累计{totalHours}小时
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs font-bold text-white/90">经验值</span>
          <span className="text-[11px] font-semibold text-white/80">
            {currentXp.toLocaleString()} / {maxXp.toLocaleString()} XP
          </span>
        </div>
        <div
          className="h-[14px] w-full overflow-hidden rounded-full"
          style={{ background: "rgba(255,255,255,0.2)" }}
        >
          <div
            className="relative h-full rounded-full transition-all duration-700"
            style={{
              width: `${percent}%`,
              background: "linear-gradient(90deg, #FFD93D, #FF9F43)",
            }}
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 60%)",
              }}
            />
          </div>
        </div>
        <p className="mt-1 text-right text-[10px] font-semibold text-white/60">
          还需 {remaining} XP 升级
        </p>
      </div>
    </section>
  );
}
