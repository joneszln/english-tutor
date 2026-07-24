import { useParams, useNavigate } from "react-router-dom";
import { Share2, ArrowLeft, Check, Lock, Calendar, Star, Zap, Globe } from "lucide-react";
import { badges } from "@/data/mock";

export default function AchievementDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const badge = badges.find((b) => b.id === id) ?? badges[0];

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "未解锁";
    const d = new Date(dateStr);
    return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
  };

  const difficultyStars = badge.difficulty
    ? "⭐".repeat(badge.difficulty) + "☆".repeat(5 - badge.difficulty)
    : "☆☆☆☆☆";

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部栏 */}
      <div
        className="sticky top-0 z-10 flex items-center justify-between px-4 py-3"
        style={{
          background:
            "linear-gradient(180deg, var(--eng-background) 80%, transparent)",
        }}
      >
        <button
          type="button"
          onClick={() => navigate("/achievements")}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-card shadow-sm"
          aria-label="返回"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <span
          className="text-base font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          成就详情
        </span>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-card shadow-sm"
          aria-label="分享"
        >
          <Share2 className="h-5 w-5 text-foreground" />
        </button>
      </div>

      {/* 成就展示 */}
      <div className="relative flex flex-col items-center px-4 pb-6 pt-4">
        {/* 装饰光点 */}
        <div className="pointer-events-none absolute left-1/2 top-6 h-[200px] w-[200px] -translate-x-1/2">
          <span
            className="absolute h-2.5 w-2.5 rounded-full opacity-70"
            style={{ background: "#FFD93D", top: "10px", left: "20px" }}
          />
          <span
            className="absolute h-2 w-2 rounded-full opacity-60"
            style={{ background: "#FF6B6B", top: "25px", right: "25px" }}
          />
          <span
            className="absolute h-1.5 w-1.5 rounded-full opacity-50"
            style={{ background: "#9B72F2", top: "5px", right: "60px" }}
          />
          <span
            className="absolute bottom-30 left-15 h-3 w-3 rotate-45 rounded-sm opacity-60"
            style={{ background: "#FFD93D" }}
          />
          <span
            className="absolute bottom-50 right-10 h-2 w-2 rounded-full opacity-50"
            style={{ background: "#6BCB77" }}
          />
        </div>

        {/* 金色徽章圆 */}
        <div
          className="relative flex h-[120px] w-[120px] animate-float items-center justify-center rounded-full text-5xl"
          style={{
            background:
              "linear-gradient(135deg, #FFD93D 0%, #FFB800 50%, #FFA500 100%)",
            boxShadow:
              "0 8px 32px rgba(255,217,61,0.4), inset 0 -4px 12px rgba(255,165,0,0.3)",
          }}
        >
          <span className="relative z-10">{badge.emoji}</span>
        </div>

        {/* 徽章名 */}
        <h1
          className="mt-5 text-2xl font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          {badge.label}
        </h1>

        {/* 解锁状态 */}
        {badge.unlocked ? (
          <span
            className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#6BCB77] px-3 py-1 text-xs font-bold text-white"
          >
            <Check className="h-3.5 w-3.5" /> 已解锁
          </span>
        ) : (
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">
            <Lock className="h-3.5 w-3.5" /> 未解锁
          </span>
        )}

        {/* 描述 */}
        <p className="mt-3 px-2 text-center text-sm leading-relaxed text-muted-foreground">
          {badge.description ?? "继续学习以解锁该成就！"}
        </p>
      </div>

      {/* 成就统计卡 */}
      <div className="mx-4 rounded-2xl bg-card p-4 shadow-sm">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4F6EF7]/10">
              <Calendar className="h-4 w-4 text-[#4F6EF7]" />
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground">获得时间</p>
              <p className="text-xs font-bold text-foreground">
                {formatDate(badge.unlockedDate)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFD93D]/15">
              <Star className="h-4 w-4 text-[#F59E0B]" />
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground">难度</p>
              <p className="text-xs font-bold text-foreground">{difficultyStars}</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#9B72F2]/10">
              <Zap className="h-4 w-4 text-[#9B72F2]" />
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground">获得XP</p>
              <p className="text-xs font-bold text-foreground">
                +{badge.xp ?? 0} XP
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF6B6B]/10">
              <Globe className="h-4 w-4 text-[#FF6B6B]" />
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground">全球获得率</p>
              <p className="text-xs font-bold text-foreground">
                {badge.globalRate ?? "—"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 进度里程碑 */}
      {badge.milestones && badge.milestones.length > 0 && (
        <div className="mx-4 mt-5 rounded-2xl bg-card p-4 shadow-sm">
          <h3
            className="mb-3 text-sm font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            进度里程碑
          </h3>
          <div className="flex flex-col gap-2.5">
            {badge.milestones.map((m) => (
              <div
                key={m.id}
                className="flex items-center gap-3 rounded-xl p-2.5"
                style={{
                  backgroundColor: m.done
                    ? "rgba(107,203,119,0.08)"
                    : "rgba(139,146,176,0.08)",
                }}
              >
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    m.done ? "bg-[#6BCB77]" : "bg-muted"
                  }`}
                >
                  {m.done ? (
                    <Check className="h-3.5 w-3.5 text-white" />
                  ) : (
                    <Lock className="h-3 w-3 text-muted-foreground" />
                  )}
                </div>
                <span
                  className={`text-sm ${
                    m.done ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 相关成就 */}
      {badge.related && badge.related.length > 0 && (
        <div className="mx-4 mt-5">
          <h3
            className="mb-3 text-sm font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            相关成就
          </h3>
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-1">
            {badge.related.map((r, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  const target = badges.find(
                    (b) => b.label === r.label || b.emoji === r.emoji,
                  );
                  if (target) navigate(`/achievement/${target.id}`);
                }}
                className="flex flex-shrink-0 flex-col items-center gap-2"
              >
                <div
                  className={`relative flex h-16 w-16 items-center justify-center rounded-full text-2xl ${
                    !r.unlocked && "opacity-40"
                  }`}
                  style={{
                    background: r.unlocked
                      ? r.gradient ?? "linear-gradient(135deg, #FFD93D, #FFB800)"
                      : "linear-gradient(135deg, #C0C0C0, #A0A0A0)",
                    boxShadow: r.unlocked
                      ? "0 4px 16px rgba(79,110,247,0.3)"
                      : undefined,
                  }}
                >
                  <span className="relative z-10">{r.emoji}</span>
                  {!r.unlocked && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-full">
                      <Lock className="h-4 w-4 text-white" />
                    </div>
                  )}
                </div>
                <span
                  className={`text-center text-xs font-bold leading-tight ${
                    r.unlocked ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {r.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="h-6" />
    </div>
  );
}
