import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Star, Volume2, Mic, Check } from "lucide-react";
import { speakingScenes, SpeakingScene } from "../data/mock";

export default function DailySpeaking() {
  const navigate = useNavigate();
  const [currentScene, setCurrentScene] = useState<SpeakingScene>(speakingScenes[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [hasResult, setHasResult] = useState(true);

  const handleRecord = () => {
    setIsRecording((v) => !v);
    if (isRecording) {
      setHasResult(true);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-background">
      <header className="sticky top-0 z-30 grid grid-cols-[1fr_auto_1fr] items-center border-b border-border bg-card/90 px-4 py-3 backdrop-blur-md">
        <div className="flex justify-start">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-muted transition-colors hover:bg-border"
            aria-label="返回"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>
        </div>
        <h1 className="text-lg font-bold text-foreground" style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}>
          每日口语
        </h1>
        <div className="flex justify-end">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-muted transition-colors hover:bg-border"
            aria-label="收藏"
          >
            <Star className="h-5 w-5" style={{ color: "#FFD93D" }} />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-28">
        <section className="mb-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">第 {currentScene.day} 天 / 30天挑战</span>
            <span className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: "#FFF3E0", color: "#FF9F43" }}>
              连续打卡 🔥{currentScene.day}天
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full"
              style={{ width: `${(currentScene.day / 30) * 100}%`, background: "linear-gradient(90deg,#4F6EF7,#48DBFB)" }}
            />
          </div>
        </section>

        <section
          className="mb-5 overflow-hidden rounded-2xl p-5"
          style={{ background: "linear-gradient(135deg,#4F6EF7 0%,#48DBFB 100%)" }}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 text-4xl">🎙️</div>
            <div className="flex-1 text-white">
              <h2 className="mb-1 text-xl font-bold" style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}>
                {currentScene.title}
              </h2>
              <p className="mb-3 text-sm opacity-90">学习如何在{currentScene.title}场景自信交流</p>
              <div className="flex items-center gap-2">
                <span className="rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: "rgba(255,255,255,0.25)", color: "#fff" }}>
                  {currentScene.level}
                </span>
                <span className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: "#FFD93D", color: "#1A1A2E" }}>
                  +{currentScene.xp} XP
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-5">
          <h3 className="mb-3 text-base font-bold text-foreground" style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}>
            🎯 核心词汇
          </h3>
          <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
            {currentScene.vocabulary.map((v) => (
              <div
                key={v.en}
                className="flex-sh-0 rounded-full px-4 py-2 text-sm font-medium"
                style={{ background: v.bg, color: v.color }}
              >
                {v.en} {v.zh}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-5">
          <h3 className="mb-3 text-base font-bold text-foreground" style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}>
            💬 对话学习
          </h3>
          <div className="space-y-3">
            {currentScene.dialogue.map((turn, idx) => {
              const isYou = turn.speaker === "you";
              return (
                <div key={idx} className={`flex items-end gap-2 ${isYou ? "justify-end" : ""}`}>
                  {!isYou && (
                    <div
                      className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                      style={{ background: "#6BCB77" }}
                    >
                      O
                    </div>
                  )}
                  <div
                    className={`relative max-w-[80%] rounded-2xl px-4 py-3 ${isYou ? "rounded-br-md" : "rounded-bl-md"}`}
                    style={{ background: isYou ? "#E3F0FF" : "#E3F9E5" }}
                  >
                    <p className="text-sm font-medium text-gray-900">{turn.en}</p>
                    <p className="mt-1 text-xs text-gray-600">{turn.zh}</p>
                    <button
                      type="button"
                      className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full"
                      style={{ background: isYou ? "#BBDEFB" : "#C8E6C9" }}
                      aria-label="播放发音"
                    >
                      <Volume2 className="h-3 w-3" style={{ color: isYou ? "#4F6EF7" : "#4CAF50" }} />
                    </button>
                  </div>
                  {isYou && (
                    <div
                      className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                      style={{ background: "#4F6EF7" }}
                    >
                      Y
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-5">
          <h3 className="mb-3 text-base font-bold text-foreground" style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}>
            🎤 跟读练习
          </h3>
          <div className="rounded-2xl border border-border bg-card p-5">
            <p className="mb-4 text-sm text-gray-700">请跟着录音朗读以下句子</p>
            <div className="mb-5 rounded-xl px-4 py-3" style={{ background: "#F0EDFF", borderLeft: "3px solid #9B72F2" }}>
              <p className="text-sm font-semibold text-gray-900">{currentScene.practiceSentence}</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="relative">
                {isRecording && (
                  <div
                    className="pulse-ring absolute inset-0 rounded-full"
                    style={{ background: "linear-gradient(135deg,#FF6B6B,#FF9F43)" }}
                  />
                )}
                <button
                  type="button"
                  onClick={handleRecord}
                  className="relative flex h-16 w-16 items-center justify-center rounded-full shadow-lg transition-transform active:scale-95"
                  style={{ background: "linear-gradient(135deg,#FF6B6B,#FF9F43)" }}
                  aria-label="录音"
                >
                  <Mic className="h-7 w-7 text-white" />
                </button>
              </div>
              <p className="text-xs text-muted-foreground">
                {isRecording ? "松开结束录音" : "按住录音，松开结束"}
              </p>
            </div>
          </div>
        </section>

        {hasResult && (
          <section className="mb-5">
            <h3 className="mb-3 text-base font-bold text-foreground" style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}>
              本次练习评分
            </h3>
            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="mb-4 flex items-center gap-5">
                <div
                  className="relative flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full"
                  style={{ border: "4px solid #6BCB77" }}
                >
                  <div className="text-center">
                    <span className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Fredoka',sans-serif" }}>
                      {Math.round(currentScene.scoreCriteria.reduce((a, b) => a + b.value, 0) / currentScene.scoreCriteria.length)}
                    </span>
                    <span className="text-xs text-muted-foreground">/100</span>
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  {currentScene.scoreCriteria.map((s) => (
                    <div key={s.label} className="flex items-center gap-2">
                      <span className="w-10 text-xs font-semibold text-muted-foreground">{s.label}</span>
                      <div className="h-2 flex-1 rounded-full bg-muted">
                        <div className="h-full rounded-full" style={{ width: `${s.value}%`, background: s.color }} />
                      </div>
                      <span className="text-xs font-bold text-foreground">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl py-2 text-center" style={{ background: "#E3F9E5" }}>
                <p className="text-sm font-bold" style={{ color: "#4CAF50" }}>
                  很好！继续加油 🎉
                </p>
              </div>
            </div>
          </section>
        )}

        <section className="mb-5">
          <h3 className="mb-3 text-base font-bold text-foreground" style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}>
            更多练习场景
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {speakingScenes.filter((s) => s.id !== currentScene.id).slice(0, 4).map((scene) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => {
                  setCurrentScene(scene);
                  setHasResult(false);
                  setIsRecording(false);
                }}
                className="rounded-xl border border-border bg-card p-3 text-left transition-all hover:border-primary hover:shadow-md"
              >
                <div className="mb-1 flex items-center gap-1">
                  <span className="text-xs font-bold" style={{ color: "#4F6EF7" }}>Day {scene.day}</span>
                  <span className="rounded-full px-1.5 py-0.5 text-xs" style={{ background: "#EDE7FF", color: "#9B72F2" }}>{scene.level}</span>
                </div>
                <p className="text-sm font-semibold text-gray-900">{scene.title}</p>
                <p className="text-xs text-gray-500">+{scene.xp} XP</p>
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div
          className="mx-auto flex w-full max-w-md gap-3 border-t border-border bg-card px-4 py-3"
        >
          <button
            type="button"
            className="flex-1 rounded-xl border-2 border-border py-3 text-sm font-bold text-foreground transition-colors"
            onClick={() => {
              setHasResult(false);
              setIsRecording(false);
            }}
          >
            重新练习
          </button>
          <button
            type="button"
            className="flex-1 rounded-xl py-3 text-sm font-bold text-white transition-transform active:scale-95"
            style={{
              background: "linear-gradient(135deg,#4F6EF7,#9B72F2)",
              boxShadow: "0 4px 15px rgba(79,110,247,0.4)",
            }}
            onClick={() => navigate("/")}
          >
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4" /> 完成打卡
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
