import { useState } from "react";
import { Play, Pause, Check, X, Zap, CheckCircle } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { listeningData } from "@/data/mock";
import { cn } from "@/lib/utils";

export default function Listening() {
  const [level, setLevel] = useState<string>(listeningData.currentLevel);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const q = listeningData.currentQuestion;

  const handleSelect = (label: string) => {
    if (showResult) return;
    setSelected(label);
    setShowResult(true);
  };

  const isCorrect = selected
    ? q.options.find((o) => o.label === selected)?.correct
    : false;

  return (
    <div className="pb-6">
      <PageHeader title="听力训练" backTo="/" />

      {/* 难度切换 */}
      <div className="px-5 py-3">
        <div className="flex gap-2">
          {listeningData.levels.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLevel(l)}
              className={cn(
                "flex-1 rounded-full py-2 text-sm font-semibold transition-colors",
                level === l
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground",
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* 音频播放器卡片 */}
      <div className="px-5 pt-2">
        <div
          className="relative overflow-hidden rounded-3xl p-6 shadow-lg"
          style={{
            background: "linear-gradient(135deg, #9B72F2 0%, #4F6EF7 100%)",
          }}
        >
          <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-white/10" />
          <div className="absolute -bottom-4 -left-4 h-20 w-20 rounded-full bg-white/10" />
          <div className="relative z-10">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-xs text-white/70">当前音频</p>
                <p
                  className="text-base font-bold text-white"
                  style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
                >
                  {q.audioTitle}
                </p>
              </div>
              <div className="rounded-full bg-white/20 px-2.5 py-1">
                <span className="text-xs font-semibold text-white">
                  {q.duration}
                </span>
              </div>
            </div>

            {/* 波形 */}
            <div className="my-4 flex h-12 items-center justify-center gap-1">
              {Array.from({ length: 30 }).map((_, i) => {
                const heights = [
                  8, 14, 20, 12, 28, 18, 36, 24, 40, 16, 32, 22, 38, 14, 26,
                  18, 34, 10, 30, 20, 42, 16, 28, 24, 36, 12, 22, 18, 32, 14,
                ];
                return (
                  <div
                    key={i}
                    className="w-1 rounded-full bg-white/80"
                    style={{
                      height: `${heights[i]}px`,
                      opacity: i < 12 ? 1 : 0.4,
                    }}
                  />
                );
              })}
            </div>

            {/* 播放按钮 + 进度 */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-md active:scale-90"
                aria-label={playing ? "暂停" : "播放"}
              >
                {playing ? (
                  <Pause className="h-5 w-5 text-primary" fill="currentColor" />
                ) : (
                  <Play
                    className="ml-0.5 h-5 w-5 text-primary"
                    fill="currentColor"
                  />
                )}
              </button>
              <div className="flex-1">
                <div className="h-1.5 overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-white transition-all duration-300"
                    style={{ width: "40%" }}
                  />
                </div>
                <div className="mt-1 flex justify-between text-[10px] text-white/70">
                  <span>00:18</span>
                  <span>{q.duration}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 题目 */}
      <div className="px-5 pt-5">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="mb-3 text-sm font-bold text-foreground">
            {q.question}
          </p>
          <div className="space-y-2.5">
            {q.options.map((opt) => {
              const isThisSelected = selected === opt.label;
              const showCorrect = showResult && opt.correct;
              const showWrong = showResult && isThisSelected && !opt.correct;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handleSelect(opt.label)}
                  disabled={showResult}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border-2 p-3 text-left transition-all active:scale-[0.98]",
                    showCorrect
                      ? "border-eng-green bg-eng-green/10"
                      : showWrong
                        ? "border-red-500 bg-red-500/10"
                        : "border-border bg-input hover:border-primary/40",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                      showCorrect
                        ? "bg-eng-green text-white"
                        : showWrong
                          ? "bg-red-500 text-white"
                          : "bg-muted text-muted-foreground",
                    )}
                  >
                    {showCorrect ? (
                      <Check className="h-4 w-4" />
                    ) : showWrong ? (
                      <X className="h-4 w-4" />
                    ) : (
                      opt.label
                    )}
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    {opt.text}
                  </span>
                </button>
              );
            })}
          </div>
          {showResult && (
            <button
              type="button"
              onClick={() => {
                setSelected(null);
                setShowResult(false);
              }}
              className="mt-3 w-full rounded-xl bg-primary py-2.5 text-sm font-bold text-primary-foreground active:scale-95"
            >
              {isCorrect ? "下一题" : "再试一次"}
            </button>
          )}
        </div>
      </div>

      {/* 数据统计 */}
      <div className="grid grid-cols-3 gap-3 px-5 pt-4">
        <div className="rounded-2xl border border-border bg-card p-3 text-center">
          <CheckCircle className="mx-auto mb-1 h-5 w-5 text-eng-green" />
          <p
            className="text-sm font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            {listeningData.stats.completed}/{listeningData.stats.total}题
          </p>
          <p className="text-[11px] text-muted-foreground">已完成</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-3 text-center">
          <div className="mx-auto mb-1 text-base">🎯</div>
          <p
            className="text-sm font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            {listeningData.stats.accuracy}%
          </p>
          <p className="text-[11px] text-muted-foreground">正确率</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-3 text-center">
          <Zap className="mx-auto mb-1 h-5 w-5 text-yellow-500" />
          <p
            className="text-sm font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            +{listeningData.stats.xp} XP
          </p>
          <p className="text-[11px] text-muted-foreground">本节获得</p>
        </div>
      </div>

      {/* 主题分类 */}
      <div className="px-5 pt-5">
        <h3
          className="mb-3 font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          主题分类
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {listeningData.topics.map((t) => (
            <button
              key={t.id}
              type="button"
              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5 text-left transition-all hover:border-primary/30 active:scale-[0.98]"
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl"
                style={{ backgroundColor: `${t.color}20` }}
              >
                {t.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-foreground">{t.label}</p>
                <p className="text-xs text-muted-foreground">{t.count} 篇练习</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
