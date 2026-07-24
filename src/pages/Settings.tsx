import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { settingsData } from "@/data/mock";

interface SettingItem {
  id: string;
  icon: string;
  label: string;
  type?: "value" | "toggle" | "nav";
  value?: string | boolean;
  route?: string;
}

export default function Settings() {
  const navigate = useNavigate();
  const { user, learningSettings, appSettings, account } = settingsData;

  // 本地维护 toggle 状态
  const [learningToggles, setLearningToggles] = useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(
        learningSettings
          .filter((i: SettingItem) => i.type === "toggle")
          .map((i: SettingItem) => [i.id, Boolean(i.value)]),
      ),
  );
  const [appToggles, setAppToggles] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      appSettings
        .filter((i: SettingItem) => i.type === "toggle")
        .map((i: SettingItem) => [i.id, Boolean(i.value)]),
    ),
  );

  const toggleLearning = (id: string) =>
    setLearningToggles((p) => ({ ...p, [id]: !p[id] }));
  const toggleApp = (id: string) =>
    setAppToggles((p) => ({ ...p, [id]: !p[id] }));

  const renderToggle = (on: boolean) => (
    <div
      className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
        on ? "bg-[#6BCB77]" : "bg-muted-foreground/30"
      }`}
    >
      <div
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
          on ? "right-0.5" : "left-0.5"
        }`}
      />
    </div>
  );

  const renderRow = (
    item: SettingItem,
    onToggle?: (id: string) => void,
    toggleState?: Record<string, boolean>,
  ) => {
    const isToggle = item.type === "toggle";
    const isNav = item.type === "nav";
    const isOn = toggleState ? toggleState[item.id] : Boolean(item.value);
    const content = (
      <>
        <div className="flex items-center gap-3">
          <span className="text-lg">{item.icon}</span>
          <span className="text-sm font-semibold text-foreground">
            {item.label}
          </span>
        </div>
        {isToggle ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggle?.(item.id);
            }}
            aria-label={`切换 ${item.label}`}
          >
            {renderToggle(isOn)}
          </button>
        ) : (
          <div className="flex items-center gap-1 text-muted-foreground">
            {item.value && (
              <span className="text-sm">{item.value as string}</span>
            )}
            <ChevronRight className="h-4 w-4 opacity-40" />
          </div>
        )}
      </>
    );

    if (isNav && item.route) {
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => navigate(item.route as string)}
          className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-muted/30"
        >
          {content}
        </button>
      );
    }

    return (
      <div
        key={item.id}
        className="flex items-center justify-between px-4 py-3.5"
      >
        {content}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部栏 */}
      <div className="sticky top-0 z-10 flex items-center justify-center bg-background/80 px-4 py-3 backdrop-blur-md">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="absolute left-4 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted"
          aria-label="返回"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <span
          className="text-lg font-bold text-foreground"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          设置
        </span>
      </div>

      <div className="space-y-4 px-4 pt-2">
        {/* 用户资料卡 */}
        <div className="flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-xl font-bold text-white"
            style={{ background: user.avatarGradient }}
          >
            {user.avatarText}
          </div>
          <div className="min-w-0 flex-1">
            <p
              className="truncate text-base font-bold text-foreground"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              {user.name}
            </p>
            <p className="truncate text-sm text-muted-foreground">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/edit-profile")}
            className="shrink-0 rounded-full border border-primary/30 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            编辑资料
          </button>
        </div>

        {/* 学习设置 */}
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="px-4 pb-2 pt-4">
            <h3
              className="text-sm font-bold uppercase tracking-wider text-muted-foreground"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              学习设置
            </h3>
          </div>
          <div className="divide-y divide-border">
            {learningSettings.map((item: SettingItem) =>
              renderRow(item, toggleLearning, learningToggles),
            )}
          </div>
        </div>

        {/* 应用设置 */}
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="px-4 pb-2 pt-4">
            <h3
              className="text-sm font-bold uppercase tracking-wider text-muted-foreground"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              应用设置
            </h3>
          </div>
          <div className="divide-y divide-border">
            {appSettings.map((item: SettingItem) =>
              renderRow(item, toggleApp, appToggles),
            )}
          </div>
        </div>

        {/* 账号 */}
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="px-4 pb-2 pt-4">
            <h3
              className="text-sm font-bold uppercase tracking-wider text-muted-foreground"
              style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
            >
              账号
            </h3>
          </div>
          <div className="divide-y divide-border">
            {account.map((item: SettingItem) =>
              renderRow(item),
            )}
          </div>
        </div>

        {/* 退出登录 */}
        <button
          type="button"
          className="w-full rounded-2xl border-2 border-[#FF6B6B]/30 bg-card py-3.5 text-sm font-bold text-[#FF6B6B] transition-colors hover:bg-[#FF6B6B]/5 active:bg-[#FF6B6B]/10"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          退出登录
        </button>
      </div>
      <div className="h-6" />
    </div>
  );
}
