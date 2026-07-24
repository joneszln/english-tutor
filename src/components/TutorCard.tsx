import { useNavigate } from "react-router-dom";
import type { Tutor } from "@/data/mock";

export default function TutorCard({ tutor }: { tutor: Tutor }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/tutor/${tutor.id}`)}
      className="cursor-pointer overflow-hidden rounded-xl border border-border bg-card"
      style={{ borderLeft: `4px solid ${tutor.borderColor}` }}
    >
      <div className="flex items-center gap-3 p-4">
        <div className="relative shrink-0">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold text-white"
            style={{ background: tutor.gradient }}
          >
            {tutor.initials}
          </div>
          {tutor.online ? (
            <div className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-card bg-eng-green">
              <span className="absolute inset-0 animate-ping rounded-full bg-eng-green opacity-75" />
            </div>
          ) : (
            <div className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-card bg-eng-yellow" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-0.5 flex items-center justify-between">
            <h3 className="text-sm font-bold text-card-foreground">
              {tutor.name}
            </h3>
            <span className="text-sm font-bold" style={{ color: tutor.borderColor }}>
              ¥{tutor.price}
              <span className="text-xs font-normal text-muted-foreground">/节</span>
            </span>
          </div>
          <div className="mb-1.5 flex items-center gap-1.5">
            <span className="text-xs">{tutor.flag}</span>
            <span className="text-xs text-muted-foreground">{tutor.country}</span>
            <span className="mx-0.5 text-xs text-muted-foreground">·</span>
            <span className="text-xs text-yellow-500">⭐ {tutor.rating}</span>
            <span className="text-xs text-muted-foreground">
              {tutor.reviews}条评价
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {tutor.tags.map((tag, i) => (
              <span
                key={tag}
                className="rounded-full px-2 py-0.5 text-[11px] font-medium text-white"
                style={{ backgroundColor: tutor.tagColors[i % tutor.tagColors.length] }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
