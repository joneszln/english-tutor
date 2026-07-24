export default function StreakBanner() {
  const percent = 75;
  // 进度环：周长 = 2 * π * 22 ≈ 138.23
  const circumference = 138.23;
  const offset = circumference * (1 - percent / 100);

  return (
    <section className="mb-5 px-5 animate-fade-up" style={{ animationDelay: "60ms" }}>
      <div
        className="relative overflow-hidden rounded-3xl p-5"
        style={{
          background:
            "linear-gradient(135deg, #4F6EF7 0%, #9B72F2 50%, #FF6B9D 100%)",
        }}
      >
        {/* 装饰圆 */}
        <div
          className="absolute -top-5 -right-5 h-28 w-28 rounded-full opacity-20"
          style={{ background: "#FFD93D" }}
        />
        <div
          className="absolute -bottom-8 -left-3 h-24 w-24 rounded-full opacity-15"
          style={{ background: "#FFFFFF" }}
        />

        <div className="relative flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
            <span className="text-4xl">🔥</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white/80">连续学习</p>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-4xl font-bold text-white">15</span>
              <span className="text-lg font-semibold text-white/90">天</span>
            </div>
            <p className="mt-0.5 text-xs text-white/70">
              太棒了！再坚持5天解锁新成就 🏆
            </p>
          </div>
          {/* 进度环 */}
          <div className="relative h-14 w-14 shrink-0">
            <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56">
              <circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="5"
              />
              <circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke="#FFD93D"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
              {percent}%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
