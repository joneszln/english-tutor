import { useNavigate } from "react-router-dom";
import { Briefcase, Plane, Baby, Star, type LucideIcon } from "lucide-react";
import type { HomeCourse } from "@/data/mock";

const iconMap: Record<HomeCourse["iconKey"], LucideIcon> = {
  briefcase: Briefcase,
  plane: Plane,
  baby: Baby,
};

export default function CourseCard({ course }: { course: HomeCourse }) {
  const navigate = useNavigate();
  const Icon = iconMap[course.iconKey];
  // 将首页课程 id (h1, h2, ...) 映射到课程详情 id (c1, c2, ...)
  const targetId = course.id.replace(/^h/, "c");
  return (
    <div
      onClick={() => navigate(`/course/${targetId}`)}
      className="bounce-hover w-40 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div
        className="flex h-24 items-center justify-center"
        style={{ background: course.gradient }}
      >
        <Icon className="h-10 w-10 text-white/80" />
      </div>
      <div className="p-3">
        <p className="mb-1 text-sm font-bold leading-tight text-foreground">
          {course.title}
        </p>
        <p className="mb-2 text-xs text-muted-foreground">
          {course.lessons}节课 · {course.level}
        </p>
        <div className="flex items-center gap-1">
          <Star className="h-3 w-3" style={{ color: "#FFD93D" }} />
          <span className="text-xs font-semibold text-foreground">
            {course.rating}
          </span>
          <span className="text-xs text-muted-foreground">({course.reviews})</span>
        </div>
      </div>
    </div>
  );
}
