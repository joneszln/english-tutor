import { useParams } from "react-router-dom";
import { Trash2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { messages } from "@/data/mock";

export default function MessageDetail() {
  const { id } = useParams();
  const message = messages.find((m) => m.id === id) ?? messages[0];

  // 兜底：若消息没有详情数据，构造默认值
  const headerGradient =
    message.headerGradient ??
    "linear-gradient(135deg, #4F6EF7 0%, #9B72F2 100%)";
  const badgeEmoji = message.badgeEmoji ?? "📬";
  const bodyContent =
    message.bodyContent ??
    message.preview ??
    "这是一条系统消息。";
  const stats =
    message.stats ?? [
      { label: "类型", value: "系统通知", color: "#4F6EF7" },
    ];
  const actions =
    message.actions ?? [{ label: "我知道了", primary: true }];
  const related = message.related ?? [];

  return (
    <div className="pb-6">
      <PageHeader
        title="消息详情"
        backTo="/messages"
        right={
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card active:scale-95"
            aria-label="删除"
          >
            <Trash2 className="h-5 w-5 text-muted-foreground" />
          </button>
        }
      />

      {/* 顶部彩色卡片 */}
      <div className="px-4 pt-3">
        <div
          className="overflow-hidden rounded-2xl shadow-lg"
          style={{ background: headerGradient }}
        >
          <div className="px-6 py-8 text-center">
            <div className="mb-3 text-5xl">{badgeEmoji}</div>
            <h2
              className="mb-1 text-lg font-bold text-white"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              {message.title}
            </h2>
            <p className="text-xs text-white/80">{message.time}</p>
          </div>
        </div>
      </div>

      {/* 消息正文 */}
      <div className="px-4 pt-4">
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm">
              💬
            </div>
            <span className="text-sm font-bold text-foreground">消息内容</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {bodyContent}
          </p>
        </div>
      </div>

      {/* 数据统计 */}
      <div className="px-4 pt-3">
        <div className="grid grid-cols-3 gap-3">
          {stats.map((s, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-card p-3 text-center"
            >
              <p
                className="text-base font-bold"
                style={{
                  color: s.color,
                  fontFamily: "'Fredoka','Nunito',sans-serif",
                }}
              >
                {s.value}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="px-4 pt-4">
        <div className="flex gap-3">
          {actions.map((a, i) => (
            <button
              key={i}
              type="button"
              className={`flex-1 rounded-full py-3 text-sm font-bold transition-transform active:scale-95 ${
                a.primary
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "border border-border bg-card text-foreground"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* 相关内容 */}
      {related.length > 0 && (
        <div className="px-4 pt-5">
          <h3
            className="mb-3 font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            相关内容
          </h3>
          <div className="space-y-2">
            {related.map((r, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-lg">
                  {r.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">
                    {r.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
