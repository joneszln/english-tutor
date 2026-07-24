import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  X,
  Mic,
  Video,
  MessageCircle,
  Gift,
  Send,
  Zap,
  Clock,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { tutorClassData } from "@/data/mock";

const iconMap: Record<string, LucideIcon> = {
  mic: Mic,
  video: Video,
  "message-circle": MessageCircle,
  gift: Gift,
};

export default function TutorClass() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [chatOpen, setChatOpen] = useState(true);
  const [inputText, setInputText] = useState("");

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* 顶部退出栏 */}
      <div className="flex items-center justify-between px-4 py-3">
        <button
          type="button"
          onClick={() => navigate(`/tutor/${id}`)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card active:scale-95"
          aria-label="结束课程"
        >
          <X className="h-5 w-5 text-foreground" />
        </button>
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-red-500" />
          <span className="text-sm font-semibold text-foreground">直播中</span>
        </div>
        <button
          type="button"
          className="rounded-full bg-red-500 px-4 py-1.5 text-sm font-bold text-white active:scale-95"
        >
          结束
        </button>
      </div>

      {/* 视频区域 */}
      <div
        className="relative mx-4 overflow-hidden rounded-3xl shadow-lg"
        style={{
          background:
            "linear-gradient(135deg, #1A1D3A 0%, #2A2E52 50%, #1A1D3A 100%)",
          aspectRatio: "4/3",
        }}
      >
        {/* 装饰光晕 */}
        <div className="absolute left-1/4 top-1/4 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute right-1/4 bottom-1/4 h-32 w-32 translate-x-1/2 translate-y-1/2 rounded-full bg-primary/10 blur-2xl" />

        {/* 外教头像 + 脉冲圈 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="relative">
            <div className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
            <div className="absolute -inset-2 rounded-full border-2 border-primary/40" />
            <div
              className="relative flex h-24 w-24 items-center justify-center rounded-full text-3xl font-bold text-white shadow-2xl"
              style={{ background: tutorClassData.tutorGradient }}
            >
              {tutorClassData.tutorInitials}
            </div>
          </div>
          <p className="mt-4 text-base font-bold text-white">
            {tutorClassData.tutorName}
          </p>
          <p className="mt-1 text-sm text-white/60">正在上课中...</p>
        </div>
      </div>

      {/* 课程信息条 */}
      <div className="mx-4 mt-4 flex items-center justify-between rounded-2xl border border-border bg-card p-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          <span className="text-xs text-muted-foreground">已上课</span>
          <span
            className="text-sm font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            {tutorClassData.classInfo.duration}
          </span>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1">
          <Zap className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-bold text-primary">
            +{tutorClassData.classInfo.xp} XP
          </span>
        </div>
        <span className="text-xs font-semibold text-muted-foreground">
          {tutorClassData.classInfo.topic}
        </span>
      </div>

      {/* 工具栏 */}
      <div className="mx-4 mt-3 grid grid-cols-4 gap-3">
        {tutorClassData.tools.map((tool) => {
          const Icon = iconMap[tool.icon];
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() =>
                tool.label === "聊天" && setChatOpen((v) => !v)
              }
              className={`flex flex-col items-center gap-1.5 rounded-2xl border py-3 transition-all active:scale-95 ${
                tool.active
                  ? "border-primary/30 bg-primary/10"
                  : "border-border bg-card"
              }`}
            >
              <Icon
                className={`h-5 w-5 ${
                  tool.active ? "text-primary" : "text-muted-foreground"
                }`}
              />
              <span
                className={`text-[11px] font-semibold ${
                  tool.active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {tool.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* 聊天区 */}
      {chatOpen && (
        <div className="mx-4 mt-3 flex-1 rounded-2xl border border-border bg-card p-3">
          <p className="mb-2 text-xs font-bold text-muted-foreground">
            课堂消息
          </p>
          <div className="space-y-2">
            {tutorClassData.messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.role === "tutor" ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 text-xs ${
                    m.role === "tutor"
                      ? "rounded-tl-sm bg-muted text-foreground"
                      : "rounded-tr-sm bg-primary text-primary-foreground"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 底部输入栏 */}
      <div className="mt-auto border-t border-border bg-card p-3">
        <div className="mx-auto flex w-full max-w-md items-center gap-2">
          <button
            type="button"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 active:scale-95"
            aria-label="语音"
          >
            <Mic className="h-5 w-5 text-primary" />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="说点什么..."
            className="h-10 flex-1 rounded-full border border-border bg-input px-4 text-sm text-foreground outline-none focus:border-primary"
          />
          <button
            type="button"
            disabled={!inputText.trim()}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-95 disabled:opacity-50"
            aria-label="发送"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
