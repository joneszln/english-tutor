import { useState } from "react";
import { Heart, Zap, X, Check, Volume2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { wordChallengeData } from "@/data/mock";
import { cn } from "@/lib/utils";

export default function WordChallenge() {
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const q = wordChallengeData.currentQuestion;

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
      <PageHeader title="单词闯关" backTo="/" />

      {/* 顶部状态栏 */}
      <div className="flex items-center justify-between px-5 py-3">
        {/* 生命值 */}
        <div className="flex items-center gap-1">
          {Array.from({ length: wordChallengeData.hearts }).map((_, i) => (
            <Heart
              key={i}
              className="h-5 w-5 fill-red-500 text-red-500"
            />
          ))}
        </div>
        {/* 关卡进度 */}
        <div className="flex flex-1 items-center gap-2 px-4">
          <span className="text-xs font-semibold text-muted-foreground">
            第{wordChallengeData.currentLevel}/{wordChallengeData.totalLevels}关
          </span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${
                  (wordChallengeData.currentLevel /
                    wordChallengeData.totalLevels) *
                  100
                }%`,
                background: "linear-gradient(90deg,#6BCB77,#8ED99A)",
              }}
            />
          </div>
          <span
            className="text-xs font-bold text-eng-green"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            {Math.round(
              (wordChallengeData.currentLevel /
                wordChallengeData.totalLevels) *
                100,
            )}
            %
          </span>
        </div>
        {/* XP */}
        <div className="flex items-center gap-1 rounded-full bg-yellow-400/20 px-2.5 py-1">
          <Zap className="h-3.5 w-3.5 text-yellow-500" />
          <span
            className="text-xs font-bold text-yellow-500"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            +{wordChallengeData.xp} XP
          </span>
        </div>
      </div>

      {/* 题目卡片 */}
      <div className="px-5 pt-4">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-md">
          <div className="mb-2 text-center">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              选择正确的释义
            </span>
          </div>
          <div className="text-center">
            <h2
              className="text-3xl font-bold text-foreground"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              {q.word}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{q.phonetic}</p>
            <p className="mt-3 text-xs text-muted-foreground">{q.hint}</p>
          </div>
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 active:scale-90"
              aria-label="发音"
            >
              <Volume2 className="h-5 w-5 text-primary" />
            </button>
          </div>
        </div>
      </div>

      {/* 选项 */}
      <div className="grid grid-cols-2 gap-3 px-5 pt-5">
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
                "relative overflow-hidden rounded-2xl border-2 p-4 text-left transition-all active:scale-95",
                showCorrect
                  ? "border-eng-green bg-eng-green/10"
                  : showWrong
                    ? "border-red-500 bg-red-500/10"
                    : "border-border bg-card hover:border-primary/40",
              )}
              style={{
                borderColor:
                  showCorrect || showWrong
                    ? undefined
                    : !showResult
                      ? `${opt.color}30`
                      : undefined,
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: opt.color }}
                >
                  {opt.label}
                </div>
                <span className="text-sm font-semibold text-foreground">
                  {opt.text}
                </span>
              </div>
              {showCorrect && (
                <Check className="absolute right-3 top-3 h-5 w-5 text-eng-green" />
              )}
              {showWrong && (
                <X className="absolute right-3 top-3 h-5 w-5 text-red-500" />
              )}
            </button>
          );
        })}
      </div>

      {/* 答题反馈 */}
      {showResult && (
        <div className="px-5 pt-4">
          <div
            className={cn(
              "rounded-2xl p-4 text-center",
              isCorrect ? "bg-eng-green/10" : "bg-red-500/10",
            )}
          >
            <p
              className={cn(
                "text-base font-bold",
                isCorrect ? "text-eng-green" : "text-red-500",
              )}
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              {isCorrect ? "🎉 回答正确！" : "😅 答错了，再接再厉！"}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              正确答案：{q.options.find((o) => o.correct)?.text}（{q.meaning}）
            </p>
            <button
              type="button"
              onClick={() => {
                setSelected(null);
                setShowResult(false);
              }}
              className="mt-3 rounded-full bg-primary px-6 py-2 text-sm font-bold text-primary-foreground active:scale-95"
            >
              下一题
            </button>
          </div>
        </div>
      )}

      {/* 底部分数 */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-card/95 backdrop-blur-lg">
        <div className="mx-auto flex w-full max-w-md items-center justify-around px-4 py-3">
          <div className="text-center">
            <p className="text-[11px] text-muted-foreground">总分</p>
            <p
              className="text-base font-bold text-foreground"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              {wordChallengeData.totalScore}
            </p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="text-center">
            <p className="text-[11px] text-muted-foreground">连对</p>
            <p
              className="flex items-center justify-center gap-1 text-base font-bold text-orange-500"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              <Zap className="h-4 w-4 fill-orange-500" />
              {wordChallengeData.comboCount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
