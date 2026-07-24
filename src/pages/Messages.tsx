import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Trophy,
  MessageCircle,
  BookOpen,
  Users,
  Bell,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { messages, messageFilters } from "@/data/mock";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  trophy: Trophy,
  "message-circle": MessageCircle,
  "book-open": BookOpen,
  users: Users,
  bell: Bell,
};

export default function Messages() {
  const navigate = useNavigate();
  const [active, setActive] = useState<(typeof messageFilters)[number]>("全部");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = messages.filter((m) => {
    if (active === "全部") return true;
    if (active === "系统") return m.type === "system";
    return m.type === "interaction";
  });

  const unreadCount = messages.filter((m) => !m.read).length;

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="pb-6">
      <PageHeader title="消息中心" backTo="/" />

      {/* 筛选标签 */}
      <div className="px-4 py-3">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {messageFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={cn(
                "shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                active === f
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary",
              )}
            >
              {f}
              {f === "全部" && unreadCount > 0 && (
                <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 消息列表 */}
      <div className="space-y-2 px-4">
        {filtered.map((m) => {
          const Icon = iconMap[m.icon] ?? Bell;
          const isExpanded = expandedId === m.id;
          return (
            <div
              key={m.id}
              className={cn(
                "overflow-hidden rounded-2xl border border-border bg-card transition-all",
                !m.read && "ring-1 ring-primary/20",
                !m.read && "opacity-100",
                m.read && "opacity-75",
              )}
            >
              {/* 头部（始终可见，点击展开） */}
              <button
                type="button"
                onClick={() => toggleExpand(m.id)}
                className="flex w-full items-center gap-3 p-3.5 text-left transition-colors hover:bg-muted/30"
              >
                {/* 图标 */}
                <div
                  className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                  style={{ background: m.iconBg }}
                >
                  <Icon className="h-5 w-5 text-white" />
                  {!m.read && (
                    <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-red-500" />
                  )}
                </div>
                {/* 内容 */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="truncate text-sm font-bold text-foreground">
                      {m.title}
                    </p>
                    <span className="ml-2 shrink-0 text-[11px] text-muted-foreground">
                      {m.time}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {m.preview}
                  </p>
                </div>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300",
                    isExpanded && "rotate-180",
                  )}
                />
              </button>

              {/* 展开内容 */}
              {isExpanded && (
                <div className="px-4 pb-4">
                  {/* 详情正文 */}
                  <div
                    className="ml-[60px] rounded-xl p-3.5"
                    style={{
                      background:
                        m.detailBg ??
                        "linear-gradient(135deg, rgba(79,110,247,0.06), rgba(155,114,242,0.06))",
                    }}
                  >
                    {m.badgeEmoji && (
                      <div className="mb-2 flex items-center gap-2">
                        <span className="text-2xl">{m.badgeEmoji}</span>
                        <span className="text-sm font-bold text-gray-900">
                          {m.title}
                        </span>
                      </div>
                    )}
                    <p className="text-xs leading-relaxed text-gray-800">
                      {m.bodyContent ?? m.body ?? m.preview}
                    </p>

                    {/* 统计数据 */}
                    {m.stats && m.stats.length > 0 && (
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {m.stats.map((s, i) => (
                          <div
                            key={i}
                            className="rounded-lg bg-card/60 p-2 text-center"
                          >
                            <p
                              className="text-sm font-bold"
                              style={{ color: s.color ?? "var(--eng-primary)" }}
                            >
                              {s.value}
                            </p>
                            <p className="text-[10px] text-gray-600">
                              {s.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 操作按钮 */}
                    {m.actions && m.actions.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {m.actions.map((a, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => a.route && navigate(a.route)}
                            className={cn(
                              "rounded-full px-4 py-2 text-xs font-bold transition-all active:scale-95",
                              a.primary
                                ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"
                                : "border border-border bg-card text-foreground hover:border-primary/40",
                            )}
                          >
                            {a.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 相关内容 */}
                  {m.related && m.related.length > 0 && (
                    <div className="ml-[60px] mt-3">
                      <p className="mb-2 text-[11px] font-semibold text-muted-foreground">
                        相关内容
                      </p>
                      <div className="space-y-2">
                        {m.related.map((r, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => navigate("/courses")}
                            className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-2.5 text-left transition-colors hover:border-primary/30"
                          >
                            <div
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-base"
                              style={{ background: r.gradient }}
                            >
                              {r.emoji}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-bold text-foreground">
                                {r.title}
                              </p>
                              <p className="truncate text-[11px] text-muted-foreground">
                                {r.subtitle}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-sm text-muted-foreground">
          暂无消息
        </p>
      )}
    </div>
  );
}
