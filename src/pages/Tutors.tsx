import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import TutorCard from "@/components/TutorCard";
import { tutors, tutorFilters } from "@/data/mock";
import { cn } from "@/lib/utils";

export default function Tutors() {
  const navigate = useNavigate();
  const [active, setActive] = useState("全部");

  const filtered = tutors.filter((t) => {
    if (active === "全部") return true;
    if (active === "美式口音") return t.country === "美国";
    if (active === "英式口音") return t.country === "英国";
    return t.tags.includes(active);
  });

  return (
    <div className="mx-auto w-full max-w-md">
      {/* Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between bg-background/90 px-5 pt-4 pb-2 backdrop-blur-md">
        <h1 className="font-display text-xl font-bold text-foreground">外教师资</h1>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary/10"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </button>
      </header>

      {/* 筛选标签 */}
      <div className="px-5 py-3">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {tutorFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={cn(
                "shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                active === f
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* 推荐外教横幅 */}
      <div className="animate-fade-up px-5 pb-4" style={{ animationDelay: "60ms" }}>
        <div
          onClick={() => navigate(`/tutor/${tutors[0].id}`)}
          className="relative cursor-pointer overflow-hidden rounded-2xl"
          style={{ background: "linear-gradient(135deg, #48DBFB 0%, #4F6EF7 100%)" }}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-2 right-8 h-16 w-16 rounded-full bg-white/30" />
            <div className="absolute bottom-4 right-20 h-10 w-10 rounded-full bg-white/20" />
            <div className="absolute top-8 left-4 h-6 w-6 rounded-full bg-white/20" />
          </div>
          <div className="relative flex items-center gap-4 px-5 py-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/25 text-2xl font-bold text-white ring-4 ring-white/40 backdrop-blur-sm">
              SJ
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-0.5 flex items-center gap-1.5">
                <span className="rounded-full bg-eng-yellow px-2 py-0.5 text-xs font-bold text-[#1A1A2E]">
                  今日推荐外教
                </span>
              </div>
              <h2 className="text-lg font-bold leading-tight text-white">
                Sarah Johnson
              </h2>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-sm text-yellow-200">⭐ 4.9</span>
                <span className="text-xs text-white/70">5年教学经验 · 专攻口语</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 精选外教 */}
      <div className="flex items-center justify-between px-5 pb-3">
        <h2 className="text-base font-bold text-foreground">精选外教</h2>
        <span className="text-xs text-muted-foreground">共 {tutors.length * 32} 位</span>
      </div>

      <div className="space-y-3 px-5 pb-20">
        {filtered.map((tutor) => (
          <TutorCard key={tutor.id} tutor={tutor} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="pb-20 text-center text-sm text-muted-foreground">
          该筛选条件下暂无外教
        </p>
      )}
    </div>
  );
}
