import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Bookmark,
  Play,
  Volume2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  CheckCircle,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { courses, lessonContents, defaultLessonContent } from "@/data/mock";

export default function CourseLesson() {
  const { id, lessonId } = useParams();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id === id);
  const chapter = course?.chapters?.find((ch) => ch.id === lessonId);

  // 根据 courseId:chapterId 查找对应的小节内容，找不到则使用默认内容
  const lessonKey = `${id}:${lessonId}`;
  const lesson = lessonContents[lessonKey] ?? defaultLessonContent;

  const chapterIndex = course?.chapters?.findIndex((ch) => ch.id === lessonId) ?? 0;

  const [bookmarked, setBookmarked] = useState(false);
  const [exerciseText, setExerciseText] = useState("");

  const courseTitle = course?.title ?? "课程";
  const chapterTitle = chapter?.title ?? lesson.title;

  return (
    <div className="pb-24">
      <PageHeader
        title={`第${chapterIndex + 1}章 ${chapterTitle}`}
        backTo={`/course/${id}`}
        right={
          <button
            type="button"
            onClick={() => setBookmarked((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card shadow-sm active:scale-95"
            aria-label="收藏"
          >
            <Bookmark
              className={`h-5 w-5 ${
                bookmarked ? "fill-primary text-primary" : "text-foreground"
              }`}
            />
          </button>
        }
      />

      {/* 课程进度 */}
      <div className="px-5 pb-2 pt-3">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground">
            {courseTitle} · 进度 {chapterIndex + 1}/{course?.chapters?.length ?? 5} 节
          </span>
          <span
            className="text-xs font-bold text-primary"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            {Math.round(((chapterIndex + 1) / (course?.chapters?.length ?? 5)) * 100)}%
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full"
            style={{
              width: `${((chapterIndex + 1) / (course?.chapters?.length ?? 5)) * 100}%`,
              background: "linear-gradient(90deg,#4F6EF7,#9B72F2)",
            }}
          />
        </div>
        <div className="mt-1.5 flex justify-between px-0.5">
          {Array.from({ length: course?.chapters?.length ?? 5 }).map((_, i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-full ${
                i <= chapterIndex ? "bg-[#4F6EF7]" : "bg-muted"
              }`}
            />
          ))}
        </div>
      </div>

      {/* 视频课程卡 */}
      <div className="px-5 pt-2">
        <div
          className="relative overflow-hidden rounded-2xl shadow-lg"
          style={{
            background: "linear-gradient(135deg,#4F6EF7 0%,#9B72F2 100%)",
            aspectRatio: "16/9",
          }}
        >
          <div className="absolute right-4 top-3 h-16 w-16 rounded-full bg-white/10" />
          <div className="absolute bottom-4 left-6 h-10 w-10 rounded-full bg-white/10" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform active:scale-90">
              <Play
                className="ml-0.5 h-5 w-5 text-[#4F6EF7]"
                fill="currentColor"
              />
            </div>
          </div>
          <div className="absolute bottom-3 right-3 rounded-lg bg-black/50 px-2.5 py-1 backdrop-blur-sm">
            <span
              className="text-xs font-bold text-white"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              {lesson.videoDuration}
            </span>
          </div>
          <div className="absolute bottom-3 left-3 right-16">
            <span
              className="text-sm font-semibold text-white drop-shadow-sm"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              {chapterIndex + 1}.{lesson.index} {lesson.title}
            </span>
          </div>
        </div>
      </div>

      {/* 核心词汇 */}
      <div className="pt-5">
        <h2
          className="mb-3 px-5 text-base font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          🔑 核心词汇
        </h2>
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-5 pb-1">
          {lesson.vocabulary?.map((v) => (
            <div
              key={v.word}
              className="w-[120px] flex-shrink-0 rounded-2xl border border-border bg-card p-3.5 text-center shadow-sm"
            >
              <div
                className="text-lg font-bold"
                style={{
                  color: v.color,
                  fontFamily: "'Fredoka','Nunito',sans-serif",
                }}
              >
                {v.word}
              </div>
              <div className="mt-0.5 text-[10px] text-muted-foreground">
                {v.phonetic}
              </div>
              <div className="mt-1 text-xs font-medium text-foreground">
                {v.meaning}
              </div>
              <button
                type="button"
                className="mx-auto mt-2 flex h-7 w-7 items-center justify-center rounded-full transition-transform active:scale-90"
                style={{ backgroundColor: `${v.color}1A` }}
              >
                <Volume2
                  className="h-3.5 w-3.5"
                  style={{ color: v.color }}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 对话练习 */}
      <div className="px-5 pt-5">
        <h2
          className="mb-3 text-base font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          💬 对话练习
        </h2>
        <div className="space-y-3">
          {lesson.dialogue?.map((d, i) => (
            <div
              key={i}
              className={`flex ${
                d.speaker === "A" || i % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                  d.speaker === "A" || i % 2 === 0
                    ? "rounded-tl-sm bg-primary/10 text-card-foreground"
                    : "rounded-tr-sm bg-primary text-primary-foreground"
                }`}
              >
                <span className="mb-1 block text-[10px] font-bold opacity-70">
                  {d.speaker}
                </span>
                {d.text}
                <span className="mt-1 block text-[10px] opacity-60">
                  {d.translation}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 知识点 */}
      <div className="px-5 pt-5">
        <div
          className="rounded-2xl p-4"
          style={{ backgroundColor: "rgba(255,217,61,0.1)" }}
        >
          <h3
            className="mb-3 flex items-center gap-2 font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            <Lightbulb className="h-5 w-5 text-yellow-400" />
            知识点
          </h3>
          <ul className="space-y-2">
            {lesson.knowledgePoints?.map((p, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-card-foreground"
              >
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-yellow-500" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 课后练习 */}
      <div className="px-5 pt-5">
        <h2
          className="mb-3 text-base font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          ✏️ 课后练习
        </h2>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="mb-3 text-sm font-semibold text-foreground">
            {lesson.exercise?.question}
          </p>
          <textarea
            value={exerciseText}
            onChange={(e) => setExerciseText(e.target.value)}
            placeholder={lesson.exercise?.placeholder}
            className="h-24 w-full resize-none rounded-xl border border-border bg-input p-3 text-sm text-foreground outline-none focus:border-primary"
          />
          <button
            type="button"
            className="mt-3 w-full rounded-xl bg-primary py-2.5 text-sm font-bold text-primary-foreground transition-transform active:scale-95"
          >
            提交答案
          </button>
        </div>
      </div>

      {/* 底部上一节/下一节 */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card/95 backdrop-blur-lg">
        <div className="mx-auto flex w-full max-w-md items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => navigate(`/course/${id}`)}
            className="flex flex-1 items-center justify-center gap-1 rounded-full border border-border py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            <ChevronLeft className="h-4 w-4" />
            上一节
          </button>
          <button
            type="button"
            onClick={() => navigate(`/course/${id}`)}
            className="flex flex-1 items-center justify-center gap-1 rounded-full bg-primary py-2.5 text-sm font-bold text-primary-foreground transition-transform active:scale-95"
          >
            下一节
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
