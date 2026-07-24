import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  BookOpen,
  Video,
  Check,
} from "lucide-react";
import { studyReportData } from "@/data/mock";

export default function StudyReport() {
  const navigate = useNavigate();
  const [period, setPeriod] = useState<"week" | "month">("week");

  const { summary, dailyData, skills, weeklyBadges, streak } = studyReportData;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-md px-4 pb-6">
        {/* 顶部栏 */}
        <div className="flex items-center justify-between py-4">
          <button
            type="button"
            onClick={() => navigate("/settings")}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-card shadow-sm"
            aria-label="返回"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>
          <h1
            className="text-lg font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            学习报告
          </h1>
          <button
            type="button"
            onClick={() =>
              setPeriod(period === "week" ? "month" : "week")
            }
            className="flex items-center gap-1.5 rounded-xl bg-card px-3 py-2 text-sm font-semibold text-muted-foreground shadow-sm"
          >
            <Calendar className="h-4 w-4" />
            {period === "week" ? "本周" : "本月"}
          </button>
        </div>

        {/* 汇总横幅 */}
        <div
          className="mb-5 rounded-2xl p-5 text-white"
          style={{ background: "linear-gradient(135deg,#4F6EF7 0%,#9B72F2 100%)" }}
        >
          <p className="mb-1 text-sm font-medium opacity-90">
            {period === "week" ? "本周" : "本月"}学习总结
          </p>
          <p
            className="mb-4 text-4xl font-extrabold"
            style={{
              fontFamily: "'Fredoka','Nunito',sans-serif",
              textShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          >
            {summary.totalHours} 小时
          </p>
          <div className="flex gap-4">
            <div className="flex-1 rounded-xl bg-white/20 px-3 py-2.5 text-center backdrop-blur-sm">
              <CheckCircle2 className="mx-auto mb-1 h-4 w-4 opacity-90" />
              <p className="text-xs font-bold">完成了</p>
              <p className="text-base font-extrabold">{summary.exercises} 个练习</p>
            </div>
            <div className="flex-1 rounded-xl bg-white/20 px-3 py-2.5 text-center backdrop-blur-sm">
              <BookOpen className="mx-auto mb-1 h-4 w-4 opacity-90" />
              <p className="text-xs font-bold">学习了</p>
              <p className="text-base font-extrabold">{summary.words} 个单词</p>
            </div>
            <div className="flex-1 rounded-xl bg-white/20 px-3 py-2.5 text-center backdrop-blur-sm">
              <Video className="mx-auto mb-1 h-4 w-4 opacity-90" />
              <p className="text-xs font-bold">上了</p>
              <p className="text-base font-extrabold">{summary.classes} 节外教课</p>
            </div>
          </div>
        </div>

        {/* 每日学习时长柱状图 */}
        <div className="mb-5">
          <h2
            className="mb-4 text-base font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            每日学习时长
          </h2>
          <div className="rounded-2xl bg-card p-4 shadow-sm">
            <div
              className="flex items-end justify-between gap-2"
              style={{ height: 160 }}
            >
              {dailyData.map((day) => (
                <div
                  key={day.label}
                  className="flex flex-1 flex-col items-center gap-1.5"
                >
                  <span
                    className={`text-xs font-bold ${
                      day.isToday ? "" : "text-muted-foreground font-semibold"
                    }`}
                    style={day.isToday ? { color: "#4F6EF7" } : undefined}
                  >
                    {day.minutes}分
                  </span>
                  <div
                    className="w-full rounded-t-lg"
                    style={{
                      height: `${day.minutes}px`,
                      background: day.isToday
                        ? "linear-gradient(180deg,#4F6EF7,#6B85FF)"
                        : "rgba(79,110,247,0.4)",
                      boxShadow: day.isToday
                        ? "0 0 12px rgba(79,110,247,0.3)"
                        : undefined,
                    }}
                  />
                  <span
                    className={`text-xs ${
                      day.isToday
                        ? "font-bold"
                        : "text-muted-foreground"
                    }`}
                    style={day.isToday ? { color: "#4F6EF7" } : undefined}
                  >
                    {day.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 能力评估 */}
        <div className="mb-5">
          <h2
            className="mb-4 text-base font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            能力评估
          </h2>
          <div className="space-y-5 rounded-2xl bg-card p-5 shadow-sm">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-bold text-foreground">
                    {skill.name}
                  </span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                    style={{
                      background: `${skill.color}1A`,
                      color: skill.color,
                    }}
                  >
                    {skill.level}
                  </span>
                </div>
                <div
                  className="h-3 w-full rounded-full"
                  style={{ background: "var(--eng-muted)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${skill.progress}%`,
                      background: `linear-gradient(90deg,${skill.color},${skill.lightColor})`,
                    }}
                  />
                </div>
                <p className="mt-1 text-right text-xs font-semibold text-muted-foreground">
                  {skill.progress}%
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 本周成就 */}
        <div className="mb-5">
          <h2
            className="mb-4 text-base font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            本周成就
          </h2>
          <div className="flex gap-4 px-2">
            {weeklyBadges.map((badge) => (
              <div key={badge.id} className="flex flex-col items-center gap-2">
                <div
                  className="relative flex h-16 w-16 items-center justify-center rounded-full text-2xl"
                  style={{
                    background: badge.gradient,
                    boxShadow: `0 4px 14px ${badge.shadowColor}`,
                  }}
                >
                  {badge.emoji}
                  {badge.isNew && (
                    <span
                      className="absolute -right-1 -top-1 rounded-full px-1.5 py-0.5 text-[10px] font-extrabold text-white"
                      style={{
                        background: "#FF6B6B",
                        boxShadow: "0 2px 6px rgba(255,107,107,0.4)",
                      }}
                    >
                      NEW
                    </span>
                  )}
                </div>
                <span className="text-xs font-bold text-foreground">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 连续学习 */}
        <div
          className="mb-2 rounded-2xl p-5"
          style={{ background: "linear-gradient(135deg,#FFD93D 0%,#FF9F43 100%)" }}
        >
          <div className="mb-4 text-center">
            <p
              className="mb-1 text-2xl font-extrabold text-white"
              style={{
                fontFamily: "'Fredoka','Nunito',sans-serif",
                textShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              🔥 连续学习 {streak.days}天
            </p>
            <p className="text-sm font-semibold text-white/85">
              你比 {streak.percent}% 的用户更坚持！
            </p>
          </div>
          <div className="flex justify-center gap-3">
            {streak.daysData.map((d, i) => (
              <div
                key={i}
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  d.isToday
                    ? "border-2 border-white/70 bg-white/50"
                    : "bg-white/30"
                }`}
              >
                <Check
                  className="h-5 w-5"
                  style={{ color: d.isToday ? "#4F6EF7" : "#6BCB77" }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-center gap-3">
            {streak.daysData.map((d, i) => (
              <span
                key={i}
                className={`w-10 text-center text-[10px] font-semibold ${
                  d.isToday ? "text-white font-bold" : "text-white/70"
                }`}
              >
                {d.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
