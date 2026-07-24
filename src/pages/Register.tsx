import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Phone,
  ShieldCheck,
  Lock,
} from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [nickname, setNickname] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handleSendCode = () => {
    if (countdown > 0 || !phone) return;
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    navigate("/");
  };

  const steps = [
    { num: 1, label: "基本信息" },
    { num: 2, label: "选择偏好" },
    { num: 3, label: "完成" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto min-h-screen w-full max-w-md bg-background px-5 pb-8">
        {/* 顶部栏 */}
        <div className="flex items-center justify-between py-4">
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card shadow-sm"
            aria-label="返回"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>
          <div />
        </div>

        {/* 头部区域 */}
        <div className="mt-4 mb-6 text-center">
          <div className="mb-3 text-6xl leading-none">🚀</div>
          <h1
            className="text-2xl font-bold text-foreground"
            style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
          >
            创建你的学习账号
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            开始你的英语学习冒险吧！
          </p>
        </div>

        {/* 步骤指示器 */}
        <div className="mb-6 flex items-center justify-center gap-0">
          {steps.map((s, idx) => (
            <div key={s.num} className="flex items-center">
              <div className="flex items-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                    step >= s.num
                      ? "bg-primary text-white"
                      : "border-2 border-border text-muted-foreground"
                  }`}
                >
                  {s.num}
                </div>
                <span
                  className={`ml-2 text-xs ${
                    step >= s.num
                      ? "font-semibold text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className="mx-2 h-0.5 w-8 rounded-full"
                  style={{
                    background:
                      step > s.num ? "#4F6EF7" : "var(--eng-border)",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* 注册表单卡片 */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <form onSubmit={handleRegister} className="space-y-4">
            {/* 昵称 */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-foreground">
                昵称
              </label>
              <div
                className="flex items-center gap-2.5 rounded-xl border border-border bg-input px-3 py-2.5"
              >
                <User className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="请输入昵称"
                  className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>
            </div>

            {/* 手机号 */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-foreground">
                手机号
              </label>
              <div className="flex items-center gap-2.5 rounded-xl border border-border bg-input px-3 py-2.5">
                <Phone className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="请输入手机号"
                  className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  onClick={handleSendCode}
                  disabled={countdown > 0}
                  className="flex-shrink-0 rounded-lg px-3 py-1 text-xs font-semibold text-white transition-opacity disabled:opacity-60"
                  style={{ background: "#FF6B6B" }}
                >
                  {countdown > 0 ? `${countdown}s` : "获取验证码"}
                </button>
              </div>
            </div>

            {/* 验证码 */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-foreground">
                验证码
              </label>
              <div className="flex items-center gap-2.5 rounded-xl border border-border bg-input px-3 py-2.5">
                <ShieldCheck className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="请输入验证码"
                  className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>
            </div>

            {/* 密码 */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-foreground">
                密码
              </label>
              <div className="flex items-center gap-2.5 rounded-xl border border-border bg-input px-3 py-2.5">
                <Lock className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="设置密码 (8-20位)"
                  className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                密码需包含字母和数字
              </p>
            </div>

            {/* 确认密码 */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-foreground">
                确认密码
              </label>
              <div className="flex items-center gap-2.5 rounded-xl border border-border bg-input px-3 py-2.5">
                <Lock className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="确认密码"
                  className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>
            </div>
          </form>
        </div>

        {/* 协议勾选 */}
        <div className="mt-4 flex items-start gap-2 px-1">
          <button
            type="button"
            onClick={() => setAgreed(!agreed)}
            className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border border-border transition-colors"
            style={{ background: agreed ? "#4F6EF7" : "transparent" }}
            aria-label="同意协议"
          >
            {agreed && (
              <svg
                className="h-3 w-3 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>
          <p className="text-xs leading-relaxed text-muted-foreground">
            我已阅读并同意
            <button
              type="button"
              className="font-semibold text-primary"
            >
              《用户协议》
            </button>
            和
            <button
              type="button"
              className="font-semibold text-primary"
            >
              《隐私政策》
            </button>
          </p>
        </div>

        {/* 注册按钮 */}
        <button
          type="button"
          onClick={handleRegister}
          disabled={!agreed}
          className="mt-5 w-full rounded-xl py-3.5 text-base font-bold tracking-wider text-white shadow-lg transition-all active:scale-[0.98] disabled:opacity-60"
          style={{
            background: "linear-gradient(135deg,#4F6EF7,#6B85FF)",
            boxShadow: "0 6px 20px rgba(79,110,247,0.35)",
          }}
        >
          注 册
        </button>

        {/* 底部登录链接 */}
        <p className="mt-5 text-center text-sm text-muted-foreground">
          已有账号？
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="font-semibold text-primary hover:underline"
          >
            立即登录
          </button>
        </p>
      </div>
    </div>
  );
}
