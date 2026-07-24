import { useNavigate } from "react-router-dom";
import type { Course } from "@/data/mock";

const colorMap: Record<Course["color"], { border: string; bg: string; text: string }> = {
  blue: { border: "#4F6EF7", bg: "#E8EDFF", text: "#4F6EF7" },
  purple: { border: "#9B72F2", bg: "#F0E8FF", text: "#9B72F2" },
  green: { border: "#6BCB77", bg: "#E8FFF0", text: "#6BCB77" },
  coral: { border: "#FF6B6B", bg: "#FFE8E8", text: "#FF6B6B" },
  orange: { border: "#FF9F43", bg: "#FFF3E0", text: "#FF9F43" },
  pink: { border: "#FF6B9D", bg: "#FFE8F0", text: "#FF6B9D" },
};

export default function CourseListItem({ course }: { course: Course }) {
  const navigate = useNavigate();
  const c = colorMap[course.color];
  return (
    <div
      onClick={() => navigate(`/course/${course.id}`)}
      className="bounce-hover cursor-pointer overflow-hidden rounded-2xl border-l-4 bg-card shadow-sm"
      style={{ borderLeftColor: c.border }}
    >
      <div className="flex items-center gap-3.5 p-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl"
          style={{ backgroundColor: c.bg }}
        >
          {course.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="truncate text-sm font-bold text-card-foreground">
            {course.title}
          </h4>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {course.lessons}节课 · {course.level}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <div
              className="h-2 flex-1 rounded-full"
              style={{ backgroundColor: "var(--eng-muted)" }}
            >
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{ width: `${course.progress}%`, backgroundColor: c.border }}
              />
            </div>
            <span className="text-[11px] font-bold" style={{ color: c.text }}>
              {course.progress}%
            </span>
          </div>
        </div>
        <div
          className="shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold"
          style={{ backgroundColor: c.bg, color: c.text }}
        >
          +{course.xp} XP
        </div>
      </div>
    </div>
  );
}
