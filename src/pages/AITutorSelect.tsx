import { useNavigate } from "react-router-dom";
import { ChevronRight, Sparkles } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { aiTutors } from "@/data/mock";

export default function AITutorSelect() {
  const navigate = useNavigate();

  return (
    <div className="pb-6">
      <PageHeader title="选择 AI 外教" backTo="/" />

      {/* 顶部介绍 */}
      <div className="px-5 py-4 text-center">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-semibold text-primary">
            AI 智能外教 · 24小时陪伴
          </span>
        </div>
        <h2
          className="text-xl font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          选择你的专属 AI 外教
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          两位 AI 外教各有特色，选择最适合你的
        </p>
      </div>

      {/* AI 外教卡片 */}
      <div className="space-y-4 px-5 pt-2">
        {aiTutors.map((tutor) => (
          <button
            key={tutor.id}
            type="button"
            onClick={() => navigate(`/ai-chat/${tutor.id}`)}
            className="block w-full overflow-hidden rounded-3xl border border-border shadow-md transition-all active:scale-[0.98]"
            style={{ backgroundColor: tutor.bgColor }}
          >
            {/* 头部 */}
            <div
              className="relative overflow-hidden p-6"
              style={{ background: tutor.gradient }}
            >
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-white/15" />
              <div className="absolute -bottom-2 -left-2 h-16 w-16 rounded-full bg-white/10" />
              <div className="relative z-10 flex items-center gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white/20 text-5xl backdrop-blur-sm">
                  {tutor.emoji}
                </div>
                <div className="flex-1 text-left">
                  <h3
                    className="text-2xl font-bold text-white"
                    style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
                  >
                    {tutor.name}
                  </h3>
                  <span className="mt-1 inline-block rounded-full bg-white/25 px-3 py-0.5 text-xs font-semibold text-white backdrop-blur-sm">
                    {tutor.personality}
                  </span>
                </div>
                <ChevronRight className="h-6 w-6 text-white/80" />
              </div>
            </div>
            {/* 内容区 */}
            <div className="bg-card p-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {tutor.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {tutor.specialties.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border bg-input px-3 py-1 text-xs font-semibold text-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* 提示 */}
      <div className="px-5 pt-5">
        <p className="text-center text-xs text-muted-foreground">
          💡 所有对话内容由 AI 生成，仅供学习参考
        </p>
      </div>
    </div>
  );
}
