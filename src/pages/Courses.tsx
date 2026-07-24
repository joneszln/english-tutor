import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, PlayCircle } from "lucide-react";
import CourseListItem from "@/components/CourseListItem";
import { courses, courseCategories, type Category } from "@/data/mock";
import { cn } from "@/lib/utils";

export default function Courses() {
  const navigate = useNavigate();
  const [active, setActive] = useState<Category>("全部");

  const filtered =
    active === "全部"
      ? courses
      : courses.filter((c) => c.category === active);

  return (
    <div>
      {/* Header */}
      <header className="animate-fade-up flex items-center justify-between px-5 pt-5 pb-3">
        <h1 className="font-display text-2xl font-bold text-foreground">
          课程中心
        </h1>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card shadow-sm"
        >
          <Search className="h-5 w-5 text-muted-foreground" />
        </button>
      </header>

      {/* 分类标签 */}
      <div className="animate-fade-up px-5 pb-4" style={{ animationDelay: "60ms" }}>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {courseCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={cn(
                "shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 精选课程横幅 */}
      <div className="animate-fade-up px-5 pb-5" style={{ animationDelay: "120ms" }}>
        <div
          className="relative overflow-hidden rounded-3xl shadow-lg"
          style={{
            background: "linear-gradient(135deg, #FF6B6B, #FF9F43)",
          }}
        >
          <div className="relative z-10 p-5">
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full bg-white/25 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                入门级
              </span>
              <span className="text-xs font-medium text-white/80">2.3万人学习</span>
            </div>
            <h2 className="font-display mb-1 text-xl font-bold text-white">
              零基础英语入门
            </h2>
            <p className="mb-4 text-sm text-white/80">
              从零开始，轻松掌握基础英语对话
            </p>
            <button
              type="button"
              onClick={() => navigate(`/course/${courses[0].id}`)}
              className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 shadow-md transition-transform hover:scale-105 active:scale-95"
            >
              <PlayCircle className="h-5 w-5 text-primary" />
              <span className="text-sm font-bold text-primary">开始学习</span>
            </button>
          </div>
          {/* 装饰圆 */}
          <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-white/10" />
          <div className="absolute right-6 bottom-2 h-14 w-14 rounded-full bg-white/10" />
        </div>
      </div>

      {/* 推荐课程列表 */}
      <div className="px-5 pb-4">
        <h3 className="font-display text-lg font-bold text-foreground">推荐课程</h3>
      </div>
      <div className="grid grid-cols-1 gap-3 px-5 pb-20 lg:grid-cols-2">
        {filtered.map((course) => (
          <CourseListItem key={course.id} course={course} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="pb-20 text-center text-sm text-muted-foreground">
          该分类暂无课程
        </p>
      )}
    </div>
  );
}
