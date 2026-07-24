import { Bell, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import StreakBanner from "@/components/StreakBanner";
import QuickActions from "@/components/QuickActions";
import TaskList from "@/components/TaskList";
import CourseCard from "@/components/CourseCard";
import { homeCourses } from "@/data/mock";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* 顶部状态栏 */}
      <header className="animate-fade-up flex items-center justify-between px-5 pt-5 pb-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white"
            style={{ background: "linear-gradient(135deg, #4F6EF7, #9B72F2)" }}
          >
            明
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              早上好 👋
            </p>
            <h1 className="font-display text-xl font-bold leading-tight text-foreground">
              Hi, 小明!
            </h1>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate("/messages")}
          className="relative"
          aria-label="消息中心"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card">
            <Bell className="h-5 w-5 text-foreground" />
          </div>
          <span
            className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold text-white"
            style={{ background: "#FF6B6B" }}
          >
            3
          </span>
        </button>
      </header>

      <StreakBanner />
      <QuickActions />
      <TaskList />

      {/* 推荐课程 */}
      <section className="mb-5 px-5 animate-fade-up" style={{ animationDelay: "240ms" }}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-foreground">
            推荐课程
          </h2>
          <button
            type="button"
            onClick={() => navigate("/courses")}
            className="flex items-center gap-0.5 text-sm font-semibold text-primary"
          >
            查看全部
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-2">
          {homeCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      <div className="h-4" />
    </div>
  );
}
