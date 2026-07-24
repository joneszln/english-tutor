import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ShieldCheck,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
} from "lucide-react";

export default function ChangePassword() {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { level: 0, label: "", color: "" };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Za-z]/.test(pwd)) score++;
    if (/\d/.test(pwd)) score++;
    if (pwd.length >= 12) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    if (score <= 2) return { level: 1, label: "弱", color: "#FF6B6B" };
    if (score <= 3) return { level: 2, label: "中", color: "#FFD93D" };
    return { level: 3, label: "强", color: "#6BCB77" };
  };

  const strength = getPasswordStrength(newPassword);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/settings");
  };

  const renderBar = (level: number, barIndex: number) => {
    const colors = ["#FF6B6B", "#FFD93D", "#6BCB77"];
    const bg = barIndex < level ? colors[level - 1] : "var(--eng-muted)";
    return (
      <div
        key={barIndex}
        className="h-1.5 w-8 rounded-full"
        style={{ background: bg }}
      />
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-md px-4 pb-6">
        {/* 顶部栏 */}
        <div className="relative flex items-center justify-center py-4">
          <button
            type="button"
            onClick={() => navigate("/settings")}
            className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card shadow-sm"
            aria-label="返回"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>
          <span className="text-lg font-bold text-foreground">修改密码</span>
        </div>

        {/* 安全提示卡 */}
        <div
          className="mb-5 flex items-center gap-3 rounded-xl px-4 py-3"
          style={{ background: "#EBF0FF" }}
        >
          <div
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg"
            style={{ background: "rgba(79,110,247,0.1)" }}
          >
            <ShieldCheck
              className="h-5 w-5"
              style={{ color: "#4F6EF7" }}
            />
          </div>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "#4F6EF7" }}
          >
            为了你的账号安全，建议定期更换密码
          </p>
        </div>

        {/* 表单卡片 */}
        <div className="mb-5 overflow-hidden rounded-2xl border border-border bg-card px-5 py-2 shadow-sm">
          {/* 当前密码 */}
          <div className="py-4">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              当前密码
            </label>
            <div className="relative flex items-center rounded-xl border border-border bg-muted/50 transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
              <div className="pl-4 pr-2 text-muted-foreground">
                <Lock className="h-5 w-5" />
              </div>
              <input
                type={showCurrent ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="请输入当前密码"
                className="flex-1 bg-transparent py-3 pr-2 text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="pr-4 text-muted-foreground transition-colors hover:text-foreground"
                aria-label={showCurrent ? "隐藏密码" : "显示密码"}
              >
                {showCurrent ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          <div className="border-t border-border" />

          {/* 新密码 */}
          <div className="py-4">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              新密码
            </label>
            <div className="relative flex items-center rounded-xl border border-border bg-muted/50 transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
              <div className="pl-4 pr-2 text-muted-foreground">
                <KeyRound className="h-5 w-5" />
              </div>
              <input
                type={showNew ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="请输入新密码 (8-20位)"
                className="flex-1 bg-transparent py-3 pr-2 text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="pr-4 text-muted-foreground transition-colors hover:text-foreground"
                aria-label={showNew ? "隐藏密码" : "显示密码"}
              >
                {showNew ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {newPassword && (
              <>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    {[1, 2, 3].map((i) => renderBar(strength.level, i))}
                  </div>
                  <span
                    className="text-xs font-semibold"
                    style={{ color: strength.color }}
                  >
                    {strength.label}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  密码需包含字母和数字
                </p>
              </>
            )}
          </div>

          <div className="border-t border-border" />

          {/* 确认新密码 */}
          <div className="py-4">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              确认新密码
            </label>
            <div className="relative flex items-center rounded-xl border border-border bg-muted/50 transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
              <div className="pl-4 pr-2 text-muted-foreground">
                <KeyRound className="h-5 w-5" />
              </div>
              <input
                type={showConfirm ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="请再次输入新密码"
                className="flex-1 bg-transparent py-3 pr-2 text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="pr-4 text-muted-foreground transition-colors hover:text-foreground"
                aria-label={showConfirm ? "隐藏密码" : "显示密码"}
              >
                {showConfirm ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* 提交按钮 */}
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full rounded-xl py-3.5 text-base font-bold text-white shadow-lg transition-all active:scale-[0.98]"
          style={{
            background: "linear-gradient(135deg, #4F6EF7 0%, #6B85FF 100%)",
            boxShadow: "0 6px 20px rgba(79,110,247,0.35)",
          }}
        >
          确认修改
        </button>

        {/* 底部帮助链接 */}
        <div className="mt-4 text-center">
          <span className="text-xs text-muted-foreground">忘记当前密码？</span>
          <button type="button" className="text-xs font-semibold text-primary hover:underline">
            联系客服
          </button>
        </div>
      </div>
    </div>
  );
}
