import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Share2,
  ChevronDown,
  ChevronRight,
  PlayCircle,
  Lock,
  Users,
  Star,
  Briefcase,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { courses } from "@/data/mock";

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find((c) => c.id === id) ?? courses[0];

  const [expanded, setExpanded] = useState(false);

  const teacher = course.teacher ?? {
    name: "Sarah Chen",
    initials: "SC",
    rating: 4.9,
    experience: "8年教学经验",
    gradient: "linear-gradient(135deg, #FF6B6B, #FF9F43)",
    bio: "",
  };
  const description =
    course.description ??
    "本课程专为中国职场人士设计，涵盖商务问候与自我介绍、会议英语、邮件写作、商务谈判、汇报演示等核心场景。";
  const chapters = course.chapters ?? [];
  const price = course.price ?? 199;
  const hours = course.hours ?? 16;
  const students = course.students ?? "2.3万";

  return (
    <div className="pb-24">
      {/* 顶部栏 */}
      <PageHeader
        title={course.title}
        backTo="/courses"
        right={
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card shadow-sm active:scale-95"
            aria-label="分享"
          >
            <Share2 className="h-5 w-5 text-foreground" />
          </button>
        }
      />

      {/* Hero 卡片 */}
      <section className="px-4 pt-3">
        <div
          className="relative overflow-hidden rounded-3xl shadow-lg"
          style={{
            background: "linear-gradient(135deg, #4F6EF7 0%, #9B72F2 100%)",
          }}
        >
          <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-white/10" />
          <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-white/10" />
          <div className="relative z-10 p-5">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
              <Briefcase className="h-7 w-7 text-white" />
            </div>
            <h2
              className="mb-1 text-2xl font-bold text-white"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              {course.title}
            </h2>
            <p className="mb-3 text-sm text-white/80">
              {course.lessons}节课 · {course.level} · 约{hours}小时
            </p>
            <div className="mb-2 flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-yellow-300 text-yellow-300" />
              <span className="font-semibold text-white">{course.rating}</span>
              <span className="text-white/70">({course.reviews}评价)</span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
              <Users className="h-3.5 w-3.5" />
              {students}人学习
            </div>
          </div>
        </div>
      </section>

      {/* 讲师信息 */}
      <section className="mt-4 px-4">
        <div className="flex cursor-pointer items-center gap-3 rounded-2xl border border-border bg-card p-4">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white"
            style={{ background: teacher.gradient }}
          >
            {teacher.initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-foreground">{teacher.name}</span>
              <span
                className="rounded-full px-2 py-0.5 text-xs font-semibold"
                style={{
                  background: "rgba(79,110,247,0.1)",
                  color: "var(--eng-primary)",
                }}
              >
                课程讲师
              </span>
            </div>
            <div className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
              <span className="text-yellow-500">⭐</span>
              <span>{teacher.rating}分</span>
              <span className="mx-1">·</span>
              <span>{teacher.experience}</span>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" />
        </div>
      </section>

      {/* 课程简介 */}
      <section className="mt-4 px-4">
        <div className="rounded-2xl border border-border bg-card p-4">
          <h3
            className="mb-2 font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            课程简介
          </h3>
          <div
            className="relative overflow-hidden transition-all duration-300"
            style={{ maxHeight: expanded ? "none" : "4.5em" }}
          >
            <p className="text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-2 flex items-center gap-1 text-sm font-semibold"
            style={{ color: "var(--eng-primary)" }}
          >
            {expanded ? "收起" : "展开全部"}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </section>

      {/* 课程目录 */}
      <section className="mt-4 px-4">
        <h3
          className="mb-3 px-1 font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          课程目录
        </h3>
        <div className="flex flex-col gap-3">
          {chapters.map((ch, idx) => {
            const locked = !ch.unlocked;
            return (
            <button
              key={ch.id}
              type="button"
              disabled={locked}
              onClick={() =>
                !locked &&
                navigate(`/course/${course.id}/lesson/${ch.id}`)
              }
              className={`flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left transition-all ${
                locked
                  ? "cursor-not-allowed opacity-50"
                  : "bounce-hover cursor-pointer"
              }`}
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                style={{ background: ch.color }}
              >
                {idx + 1}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">
                  第{idx + 1}章 {ch.title}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {ch.duration} · {ch.lessonCount}节课
                </p>
              </div>
              {locked ? (
                <Lock className="h-5 w-5 shrink-0 text-muted-foreground" />
              ) : (
                <PlayCircle
                  className="h-6 w-6 shrink-0"
                  style={{ color: "var(--eng-primary)" }}
                />
              )}
            </button>
            );
          })}
        </div>
      </section>

      {/* 底部 CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card/95 backdrop-blur-lg">
        <div className="mx-auto flex w-full max-w-md items-center justify-between px-4 py-3">
          <div>
            <p className="text-xs text-muted-foreground">课程价格</p>
            <p
              className="text-2xl font-extrabold"
              style={{
                color: "var(--eng-primary)",
                fontFamily: "'Fredoka','Nunito',sans-serif",
              }}
            >
              ¥{price}
            </p>
          </div>
          <button
            type="button"
            className="rounded-full px-8 py-3 text-base font-bold text-white shadow-lg transition-transform active:scale-95"
            style={{
              background: "var(--eng-primary)",
              fontFamily: "'Fredoka','Nunito',sans-serif",
            }}
          >
            立即报名
          </button>
        </div>
      </div>
    </div>
  );
}
