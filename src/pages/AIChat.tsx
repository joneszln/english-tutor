import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Send, Mic, Lightbulb } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { aiTutors, aiChatScript_Lily } from "@/data/mock";
import { chatWithAI } from "@/services/aiService";

type ChatRole = "ai" | "user" | "tip";

interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
}

export default function AIChat() {
  const { tutorId } = useParams();
  const tutor =
    aiTutors.find((t) => t.id === tutorId) ?? aiTutors[0];

  // 根据导师选择初始脚本
  const initialMessages: ChatMessage[] =
    tutor.gender === "female"
      ? aiChatScript_Lily
      : [
          {
            id: "m1",
            role: "ai",
            text: "Hi! 我是Alex老师 👨‍🏫 很高兴见到你！今天我们专注于哪个领域？商务英语、雅思口语，还是其他话题？",
          },
        ];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: input.trim(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);
    try {
      const aiReply = await chatWithAI(input.trim());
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
    } finally {
      setTyping(false);
    }
  };

  const isFemale = tutor.gender === "female";

  return (
    <div className="flex h-screen flex-col">
      <PageHeader title={`与 ${tutor.name} 对话`} backTo="/ai-tutor-select" />

      {/* 对话区 */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-3">
          {messages.map((m) => {
            if (m.role === "tip") {
              return (
                <div
                  key={m.id}
                  className="mx-auto max-w-[90%] rounded-2xl bg-yellow-400/15 px-4 py-2.5 text-center text-xs text-yellow-600 dark:text-yellow-400"
                >
                  {m.text}
                </div>
              );
            }
            const isAI = m.role === "ai";
            return (
              <div
                key={m.id}
                className={`flex items-end gap-2 ${
                  isAI ? "justify-start" : "justify-end"
                }`}
              >
                {isAI && (
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base"
                    style={{ background: tutor.gradient }}
                  >
                    {tutor.emoji}
                  </div>
                )}
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                    isAI
                      ? isFemale
                        ? "rounded-bl-sm text-card-foreground"
                        : "rounded-bl-sm bg-primary/10 text-card-foreground"
                      : "rounded-br-sm bg-primary text-primary-foreground"
                  }`}
                  style={
                    isAI && isFemale
                      ? { backgroundColor: "rgba(255, 107, 157, 0.12)" }
                      : undefined
                  }
                >
                  {m.text}
                </div>
              </div>
            );
          })}

          {/* 打字指示器 */}
          {typing && (
            <div className="flex items-end gap-2">
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base"
                style={{ background: tutor.gradient }}
              >
                {tutor.emoji}
              </div>
              <div
                className="rounded-2xl rounded-bl-sm px-4 py-3"
                style={{
                  backgroundColor: isFemale
                    ? "rgba(255, 107, 157, 0.12)"
                    : "rgba(79, 110, 247, 0.1)",
                }}
              >
                <div className="flex gap-1">
                  <span
                    className="h-2 w-2 animate-bounce rounded-full"
                    style={{ backgroundColor: "var(--eng-muted-foreground)" }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full"
                    style={{
                      backgroundColor: "var(--eng-muted-foreground)",
                      animationDelay: "0.15s",
                    }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full"
                    style={{
                      backgroundColor: "var(--eng-muted-foreground)",
                      animationDelay: "0.3s",
                    }}
                  />
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
      </div>

      {/* 底部输入栏 */}
      <div className="border-t border-border bg-card p-3">
        <div className="mx-auto flex w-full max-w-md items-center gap-2">
          <button
            type="button"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 active:scale-95"
            aria-label="语音输入"
          >
            <Mic className="h-5 w-5 text-primary" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="输入消息..."
            className="h-10 flex-1 rounded-full border border-border bg-input px-4 text-sm text-foreground outline-none focus:border-primary"
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim()}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-95 disabled:opacity-50"
            aria-label="发送"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
        <div className="mx-auto mt-2 flex w-full max-w-md items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
          <Lightbulb className="h-3 w-3 text-yellow-500" />
          AI 会纠正你的语法错误并提供学习建议
        </div>
      </div>
    </div>
  );
}
