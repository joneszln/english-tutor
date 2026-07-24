import { useState } from "react";
import { Star, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { initialTasks, type Task } from "@/data/mock";

const colorMap: Record<Task["color"], string> = {
  blue: "#4F6EF7",
  green: "#6BCB77",
  purple: "#9B72F2",
};

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalXp = 120;

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const completed = !t.completed;
        return {
          ...t,
          completed,
          done: completed ? t.total : t.id === "t1" ? 1 : t.id === "t2" ? 12 : 0,
        };
      }),
    );
  };

  return (
    <section className="mb-5 px-5 animate-fade-up" style={{ animationDelay: "180ms" }}>
      <div className="rounded-3xl border border-border bg-card p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-xl"
              style={{ background: "#FFF3E0" }}
            >
              <span className="text-base">🎯</span>
            </div>
            <h2 className="font-display text-lg font-bold text-foreground">
              今日任务
            </h2>
          </div>
          <div
            className="flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold"
            style={{
              background: "linear-gradient(135deg, #FFD93D, #FFB800)",
              color: "#1A1A2E",
            }}
          >
            <Star className="h-3.5 w-3.5" />
            <span>+{totalXp} XP</span>
          </div>
        </div>

        <div className="space-y-3">
          {tasks.map((task) => {
            const color = colorMap[task.color];
            const progress =
              task.total > 0 ? Math.round((task.done / task.total) * 100) : 0;
            return (
              <button
                key={task.id}
                type="button"
                onClick={() => toggleTask(task.id)}
                className="flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-colors hover:opacity-90"
                style={{ background: "var(--eng-muted)" }}
              >
                <div
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-colors",
                  )}
                  style={{
                    borderColor: color,
                    background: task.completed ? color : "transparent",
                  }}
                >
                  {task.completed && <Check className="h-4 w-4 text-white" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "text-sm font-semibold text-foreground",
                      task.completed && "text-muted-foreground line-through",
                    )}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {task.completed ? "已完成" : `已完 ${task.done}/${task.total}`}
                  </p>
                </div>
                <div
                  className="h-1.5 w-16 overflow-hidden rounded-full"
                  style={{ background: "var(--eng-muted)" }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${progress}%`, background: color }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-center text-xs text-muted-foreground">
          已完成 {completedCount}/{tasks.length} 个任务
        </p>
      </div>
    </section>
  );
}
