import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Smartphone,
  Lock,
  Eye,
  EyeOff,
  MessageCircle,
  Apple,
  type LucideIcon,
} from "lucide-react";

const socialLogins: { id: string; label: string; icon: LucideIcon; bg: string }[] = [
  { id: "wechat", label: "微信", icon: MessageCircle, bg: "#6BCB77" },
  { id: "qq", label: "QQ", icon: MessageCircle, bg: "#4F6EF7" },
  { id: "apple", label: "Apple", icon: Apple, bg: "#1A1A2E" },
];

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto min-h-screen w-full max-w-md pb-8">
        {/* 顶部渐变横幅 */}
        <div
          className="relative overflow-hidden rounded-b-3xl"
          style={{
            background: "linear-gradient(135deg, #4F6EF7 0%, #9B72F2 100%)",
            paddingTop: "3rem",
            paddingBottom: "5rem",
          }}
        >
          <span
            className="absolute rounded-full"
            style={{
              width: 40,
              height: 40,
              background: "rgba(255,217,61,0.3)",
              top: 20,
              right: 30,
            }}
          />
          <span
            className="absolute rounded-full"
            style={{
              width: 24,
              height: 24,
              background: "rgba(107,203,119,0.35)",
              top: 60,
              right: 70,
            }}
          />
          <span
            className="absolute rounded-full"
            style={{
              width: 32,
              height: 32,
              background: "rgba(255,107,107,0.3)",
              top: 90,
              left: 25,
            }}
          />
          <span
            className="absolute rounded-full"
            style={{
              width: 20,
              height: 20,
              background: "rgba(72,219,251,0.35)",
              top: 40,
              left: "50%",
            }}
          />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <div
              className="mb-5 flex h-20 w-20 items-center justify-center rounded-full shadow-lg"
              style={{ background: "rgba(255,255,255,0.2)" }}
            >
              <span
                className="text-5xl leading-none"
                style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.15))" }}
              >
                🎓
              </span>
            </div>
            <h1
              className="mb-2 text-3xl font-bold text-white"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              欢迎回来！
            </h1>
            <p className="text-base text-white" style={{ opacity: 0.8 }}>
              继续你的英语学习之旅
            </p>
          </div>
        </div>

        {/* 登录表单卡片 */}
        <div
          className="relative z-10 mx-5 rounded-2xl bg-card p-6 shadow-xl"
          style={{ marginTop: "-2.5rem" }}
        >
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {/* 账号输入 */}
            <div className="relative">
              <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Smartphone className="h-5 w-5" />
              </div>
              <input
                type="text"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                placeholder="请输入手机号/邮箱"
                className="w-full rounded-xl bg-muted py-3.5 pl-12 pr-4 text-sm text-foreground placeholder:text-muted-foreground transition focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            {/* 密码输入 */}
            <div className="relative">
              <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Lock className="h-5 w-5" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                className="w-full rounded-xl bg-muted py-3.5 pl-12 pr-12 text-sm text-foreground placeholder:text-muted-foreground transition focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                aria-label={showPassword ? "隐藏密码" : "显示密码"}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>

            {/* 忘记密码 */}
            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm font-medium text-primary hover:underline"
              >
                忘记密码？
              </button>
            </div>

            {/* 登录按钮 */}
            <button
              type="submit"
              className="w-full rounded-xl py-4 text-base font-bold tracking-wider text-white transition-all duration-200 hover:shadow-lg active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #4F6EF7 0%, #7B8FFF 100%)",
                boxShadow: "0 4px 15px rgba(79,110,247,0.35)",
              }}
            >
              登 录
            </button>
          </form>
        </div>

        {/* 分割线 */}
        <div className="mx-10 mt-6 mb-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="whitespace-nowrap text-xs text-muted-foreground">
            其他登录方式
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* 第三方登录 */}
        <div className="flex items-center justify-center gap-6">
          {socialLogins.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className="flex h-12 w-12 items-center justify-center rounded-full shadow-md transition-transform hover:scale-110 active:scale-95"
                style={{ background: item.bg }}
                aria-label={item.label}
              >
                <Icon className="h-6 w-6 text-white" />
              </button>
            );
          })}
        </div>

        {/* 底部注册链接 */}
        <div className="mt-8 flex items-center justify-center gap-1">
          <span className="text-sm text-muted-foreground">还没有账号？</span>
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="text-sm font-bold text-primary hover:underline"
          >
            立即注册
          </button>
        </div>
      </main>
    </div>
  );
}
