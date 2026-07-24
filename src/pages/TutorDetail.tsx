import { useParams, useNavigate } from "react-router-dom";
import { Share2, Star, Clock, Award, BookOpen } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { tutors } from "@/data/mock";

export default function TutorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const tutor = tutors.find((t) => t.id === id) ?? tutors[0];

  const bio =
    tutor.bio ??
    "Hello! 我是一名专业的英语外教，热爱教学，善于用生动有趣的方式帮助学生提高英语能力。";
  const specialties = tutor.specialties ?? ["日常口语", "美式发音"];
  const timeSlots = tutor.timeSlots ?? [
    { date: "今天", time: "19:00 - 19:50", available: true },
    { date: "明天", time: "10:00 - 10:50", available: true },
  ];
  const reviews = tutor.reviewsList ?? [];

  return (
    <div className="pb-28">
      <PageHeader
        title={tutor.name}
        backTo="/tutors"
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

      {/* 个人信息卡 */}
      <section className="px-4 pt-4">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <div
              className="flex h-24 w-24 items-center justify-center rounded-full text-2xl font-bold text-white shadow-lg"
              style={{ background: tutor.gradient }}
            >
              {tutor.initials}
            </div>
            {tutor.online && (
              <div className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-2 border-card bg-eng-green">
                <span className="absolute inset-0 animate-ping rounded-full bg-eng-green opacity-75" />
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h2
              className="text-xl font-bold text-foreground"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              {tutor.name}
            </h2>
            <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <span>{tutor.flag}</span>
              <span>{tutor.country}</span>
              {tutor.online && (
                <span className="text-eng-green font-semibold">· 在线</span>
              )}
            </div>
            <div className="mt-1.5 flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-bold text-foreground">{tutor.rating}</span>
              <span className="text-muted-foreground">
                · {tutor.reviews}条评价
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 数据统计 */}
      <section className="mt-4 px-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-border bg-card p-3 text-center">
            <Clock className="mx-auto mb-1 h-5 w-5 text-primary" />
            <p
              className="text-base font-bold text-foreground"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              {tutor.experience}
            </p>
            <p className="text-[11px] text-muted-foreground">教学经验</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-3 text-center">
            <BookOpen className="mx-auto mb-1 h-5 w-5 text-eng-green" />
            <p
              className="text-base font-bold text-foreground"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              {tutor.totalLessons}
            </p>
            <p className="text-[11px] text-muted-foreground">累计课时</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-3 text-center">
            <Award className="mx-auto mb-1 h-5 w-5 text-yellow-500" />
            <p
              className="text-base font-bold text-foreground"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              {tutor.satisfaction}
            </p>
            <p className="text-[11px] text-muted-foreground">满意度</p>
          </div>
        </div>
      </section>

      {/* 个人简介 */}
      <section className="mt-4 px-4">
        <div className="rounded-2xl border border-border bg-card p-4">
          <h3
            className="mb-2 font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            个人简介
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {bio}
          </p>
        </div>
      </section>

      {/* 擅长领域 */}
      <section className="mt-4 px-4">
        <h3
          className="mb-3 font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          擅长领域
        </h3>
        <div className="flex flex-wrap gap-2">
          {specialties.map((s) => (
            <span
              key={s}
              className="rounded-full px-4 py-1.5 text-sm font-semibold text-white"
              style={{ background: tutor.gradient }}
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* 可预约时段 */}
      <section className="mt-5 px-4">
        <h3
          className="mb-3 font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          可预约时段
        </h3>
        <div className="space-y-2.5">
          {timeSlots.map((slot, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-2xl border border-border bg-card p-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {slot.date === "今天" ? "今" : "明"}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {slot.time}
                  </p>
                  <p className="text-xs text-muted-foreground">{slot.date}</p>
                </div>
              </div>
              <button
                type="button"
                disabled={!slot.available}
                onClick={() => navigate(`/tutor/${tutor.id}/class`)}
                className={`rounded-full px-5 py-2 text-sm font-bold transition-all ${
                  slot.available
                    ? "bg-primary text-primary-foreground active:scale-95"
                    : "cursor-not-allowed bg-muted text-muted-foreground"
                }`}
              >
                {slot.available ? "预约" : "已满"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 学员评价 */}
      <section className="mt-5 px-4">
        <h3
          className="mb-3 font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          学员评价 ({reviews.length})
        </h3>
        <div className="space-y-3">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-card p-4"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ background: r.gradient }}
                >
                  {r.initials}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-foreground">{r.name}</p>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: r.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3 w-3 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                    <span className="ml-1 text-[10px] text-muted-foreground">
                      {r.date}
                    </span>
                  </div>
                </div>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>
            </div>
          ))}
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
              ¥{tutor.price}
              <span className="text-sm font-normal text-muted-foreground">
                /节
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(`/tutor/${tutor.id}/class`)}
            className="rounded-full px-8 py-3 text-base font-bold text-white shadow-lg transition-transform active:scale-95"
            style={{
              background: "var(--eng-primary)",
              fontFamily: "'Fredoka','Nunito',sans-serif",
            }}
          >
            立即预约
          </button>
        </div>
      </div>
    </div>
  );
}
