import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Share2, Lock } from "lucide-react";
import { badges, achievementSummary } from "@/data/mock";
import { cn } from "@/lib/utils";

const progressColors = ["#4F6EF7", "#FF9F43", "#48DBFB", "#9B72F2", "#6BCB77"];

export default function Achievements() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string>("全部");

  const filteredBadges = badges.filter((b) => {
    if (activeCategory === "全部") return true;
    return b.category === activeCategory;
  });

  const unlockedBadges = filteredBadges.filter((b) => b.unlocked);
  const lockedBadges = filteredBadges.filter((b) => !b.unlocked);

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部栏 */}
      <div className="sticky top-0 z-10 flex items-center justify-between bg-background/80 px-4 py-3 backdrop-blur-md">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card"
          aria-label="返回"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <span
          className="text-lg font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          成就徽章
        </span>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card"
          aria-label="分享"
        >
          <Share2 className="h-5 w-5 text-foreground" />
        </button>
      </div>

      {/* 汇总统计条 */}
      <div className="px-4 pt-4">
        <div
          className="rounded-2xl p-4 text-white"
          style={{ background: "linear-gradient(135deg, #4F6EF7 0%, #9B72F2 100%)" }}
        >
          <div className="grid grid-cols-3 divide-x divide-white/20">
            <div className="text-center">
              <p className="text-xs text-white/70">总 XP</p>
              <p className="text-lg font-bold">+{achievementSummary.totalXp}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-white/70">已解锁</p>
              <p className="text-lg font-bold">
                {achievementSummary.unlockedCount}
                <span className="text-sm font-normal text-white/70">
                  /{achievementSummary.totalCount}
                </span>
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-white/70">排名</p>
              <p className="text-lg font-bold">#{achievementSummary.rank}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 分类筛选 */}
      <div className="px-4 py-3">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {achievementSummary.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 已获得徽章 */}
      {unlockedBadges.length > 0 && (
        <div className="px-4 pt-2">
          <h3
            className="mb-3 text-sm font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            ⭐ 已获得
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {unlockedBadges.map((badge, i) => (
              <button
                key={badge.id}
                type="button"
                onClick={() => navigate(`/achievement/${badge.id}`)}
                className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-card p-3 transition-shadow hover:shadow-md"
              >
                <div
                  className="flex h-16 w-16 animate-float items-center justify-center rounded-full text-2xl"
                  style={{
                    background: badge.gradient,
                    animationDelay: `${i * 0.2}s`,
                    boxShadow: "0 4px 16px rgba(79,110,247,0.3)",
                  }}
                >
                  {badge.emoji}
                </div>
                <span className="text-center text-xs font-bold text-foreground">
                  {badge.label}
                </span>
                <span className="rounded-full bg-[#6BCB77]/15 px-2 py-0.5 text-[10px] font-bold text-[#4F9A56]">
                  已解锁
                </span>
                {badge.xp && (
                  <span className="text-[10px] font-semibold text-[#FF9F43]">
                    +{badge.xp} XP
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 未解锁徽章 */}
      {lockedBadges.length > 0 && (
        <div className="px-4 pt-5">
          <h3
            className="mb-3 text-sm font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            🔒 未解锁
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {lockedBadges.map((badge, i) => {
              const progressColor = progressColors[i % progressColors.length];
              return (
                <div
                  key={badge.id}
                  className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-card p-3"
                >
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-muted opacity-40">
                    <span className="text-2xl">{badge.emoji}</span>
                    <div className="absolute inset-0 flex items-center justify-center rounded-full">
                      <Lock className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                  <span className="text-center text-xs font-bold text-muted-foreground">
                    {badge.label}
                  </span>
                  <span className="text-[10px] text-muted-foreground">未解锁</span>
                  {/* 进度条 */}
                  <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${badge.progress ?? 0}%`,
                        backgroundColor: progressColor,
                      }}
                    />
                  </div>
                  <span
                    className="text-[10px] font-bold"
                    style={{ color: progressColor }}
                  >
                    {badge.progress ?? 0}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 提示卡 */}
      <div className="px-4 pt-5 pb-6">
        <div className="rounded-2xl bg-[#9B72F2]/10 p-4 text-center text-xs text-[#9B72F2]">
          💡 提示：每天完成学习任务可以更快解锁成就哦！
        </div>
      </div>
    </div>
  );
}
