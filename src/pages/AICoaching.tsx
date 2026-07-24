import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Send, Mic, Lightbulb, Eye, Zap, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { aiTutorCoachingData } from "@/data/mock";
import { chatWithAI } from "@/services/aiService";

type ChatRole = "ai" | "user";

interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
}

export default function AICoaching() {
  const navigate = useNavigate();
  const { lessonProgress, topic, explanation, examples, exercise, chat } =
    aiTutorCoachingData;

  const [messages, setMessages] = useState<ChatMessage[]>(
    chat.map((c) => ({ id: c.id, role: c.role, text: c.text })),
  );
  const [input, setInput] = useState("");
  const [answer, setAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: input.trim(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    try {
      const context = `我们正在学习英语语法：${topic}。${explanation}。请针对这个主题回答学生的问题。`;
      const aiReply = await chatWithAI(input.trim(), context);
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "ai",
        text: aiReply,
      };
      setMessages((m) => [...m, aiMsg]);
    } catch (error) {
      console.error("AI chat error:", error);
      const errorMsg: ChatMessage = {
        id: `e-${Date.now()}`,
        role: "ai",
        text: "抱歉，我暂时无法回答这个问题。请稍后再试。",
      };
      setMessages((m) => [...m, errorMsg]);
    }
  };

  const handleSubmitAnswer = () => {
    if (!answer.trim() || isSubmitted) return;
    const correct = answer.trim().toLowerCase() === exercise.answer.toLowerCase();
    setIsCorrect(correct);
    setIsSubmitted(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* 顶部栏 */}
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
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#4F6EF7] to-[#9B72F2] text-xs font-bold text-white shadow-sm">
            AI
          </div>
          <span className="text-sm font-semibold text-foreground">AI助教辅导</span>
        </div>
        <div />
      </header>

      {/* 可滚动内容 */}
      <div className="flex-1 overflow-y-auto px-4 pb-28">
        {/* 课程进度 */}
        <div className="pt-4 pb-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">
              商务英语 · 第3课
            </span>
            <span className="text-xs font-bold text-primary">
              {lessonProgress.percent}%
            </span>
          </div>
          <div className="flex items-center gap-2">
            {Array.from({ length: lessonProgress.total }).map((_, i) => {
              const isDone = i < lessonProgress.current - 1;
              const isCurrent = i === lessonProgress.current - 1;
              return (
                <div
                  key={i}
                  className={`h-2 flex-1 rounded-full ${
                    isDone
                      ? "bg-[#6BCB77]"
                      : isCurrent
                        ? "bg-primary"
                        : "bg-muted"
                  }`}
                />
              );
            })}
          </div>
          <div className="mt-1.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {Array.from({ length: lessonProgress.total }).map((_, i) => (
                <div
                  key={i}
                  className={`h-2 w-2 rounded-full ${
                    i < lessonProgress.current
                      ? i === lessonProgress.current - 1
                        ? "animate-pulse bg-primary"
                        : "bg-[#6BCB77]"
                      : "bg-muted"
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] text-muted-foreground">
              {lessonProgress.current}/{lessonProgress.total} 完成
            </span>
          </div>
        </div>

        {/* 教学内容卡片 */}
        <div className="pt-3">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-between px-4 pb-2 pt-4">
              <h2 className="text-sm font-bold text-foreground">
                📝 今日语法点：{topic}
              </h2>
              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FFD93D]/20 px-2 py-0.5 text-[10px] font-bold text-[#E6B800]">
                <Zap className="h-3 w-3" /> +20 XP
              </span>
            </div>
            <div className="mx-4 mb-3 rounded-xl border border-[#4F6EF7]/15 bg-[#4F6EF7]/8 p-3">
              <p className="text-xs leading-relaxed text-foreground/80">
                <strong className="text-foreground">{topic} (Present Perfect)</strong>{" "}
                {explanation}
              </p>
            </div>
            <div className="space-y-2 px-4 pb-4">
              {examples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-r-lg border-l-[3px] py-2.5 pl-4 pr-3"
                  style={{
                    borderColor: i % 2 === 0 ? "#4F6EF7" : "#9B72F2",
                    backgroundColor:
                      i % 2 === 0 ? "rgba(79,110,247,0.05)" : "rgba(155,114,242,0.05)",
                  }}
                >
                  <p className="text-xs font-semibold text-foreground">{ex}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 练习卡片 */}
        <div className="pt-4">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-bold text-foreground">练习时间！</h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FF6B6B]/10 px-2.5 py-1 text-[11px] font-bold text-[#FF6B6B]">
                <Clock className="h-3.5 w-3.5" /> 3:00
              </span>
            </div>
            <div className="mb-3 rounded-xl bg-muted/60 p-3.5">
              <p className="mb-2 text-xs font-medium text-muted-foreground">
                请填入正确的动词形式：
              </p>
              <p className="text-sm leading-relaxed text-foreground">
                He{" "}
                <span className="mx-1 inline-block w-28 border-b-2 border-dashed border-[#4F6EF7]" />{" "}
                (work) in this company since 2020.
              </p>
            </div>
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="输入你的答案..."
              className="mb-3 w-full rounded-xl border border-border bg-muted/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            {isSubmitted && isCorrect !== null && (
              <div className={`mb-3 rounded-xl p-3 text-xs leading-relaxed ${isCorrect ? "bg-[#6BCB77]/15 text-[#4F9A56]" : "bg-[#FF6B6B]/15 text-[#E05050]"}`}>
                {isCorrect ? "✅ 回答正确！太棒了！" : `❌ 回答错误，正确答案是：${exercise.answer}`}
              </div>
            )}
            {showHint && (
              <div className="mb-3 rounded-xl bg-[#FFD93D]/15 p-3 text-xs leading-relaxed text-[#C4A200]">
                💡 {exercise.hint}
              </div>
            )}
            {showAnswer && (
              <div className="mb-3 rounded-xl bg-[#6BCB77]/15 p-3 text-xs leading-relaxed text-[#4F9A56]">
                ✅ 正确答案：<strong>{exercise.answer}</strong>
              </div>
            )}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleSubmitAnswer}
                disabled={!answer.trim() || isSubmitted}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" /> 提交答案
              </button>
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FFD93D]/15 py-2.5 text-xs font-bold text-[#C4A200] transition-colors hover:bg-[#FFD93D]/25"
              >
                <Lightbulb className="h-4 w-4" /> 提示
              </button>
              <button
                type="button"
                onClick={() => setShowAnswer((v) => !v)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-muted/60 py-2.5 text-xs font-bold text-foreground transition-colors hover:bg-muted"
              >
                <Eye className="h-4 w-4" /> 答案
              </button>
            </div>
          </div>
        </div>

        {/* 答疑区 */}
        <div className="pt-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="h-px flex-1 bg-border" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              答疑区
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="space-y-3">
            {messages.map((m) => {
              const isAI = m.role === "ai";
              return (
                <div
                  key={m.id}
                  className={`flex gap-2.5 ${isAI ? "" : "justify-end"}`}
                >
                  {isAI && (
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4F6EF7] to-[#9B72F2] text-[9px] font-bold text-white">
                      AI
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                      isAI
                        ? "rounded-tl-md border border-border bg-card text-foreground"
                        : "rounded-tr-md bg-primary text-white"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              );
            })}
            <div ref={endRef} />
          </div>
        </div>
      </div>

      {/* 固定底部输入栏 */}
      <div className="fixed bottom-0 left-1/2 w-full max-w-md -translate-x-1/2 border-t border-border bg-card/95 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="输入你的问题..."
            className="flex-1 rounded-full border-0 bg-muted px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button
            type="button"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/20"
            aria-label="语音"
          >
            <Mic className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim()}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-md shadow-primary/25 transition-colors hover:bg-primary/90 disabled:opacity-50"
            aria-label="发送"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
