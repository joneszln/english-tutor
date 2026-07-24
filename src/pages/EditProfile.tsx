import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Camera, ChevronRight, Check } from "lucide-react";

export default function EditProfile() {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState("小明");
  const [phone, setPhone] = useState("138****8888");
  const [gender, setGender] = useState("男");
  const [birthday, setBirthday] = useState("1995-06-15");
  const [region, setRegion] = useState("北京市");
  const [englishLevel, setEnglishLevel] = useState("中级");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      navigate("/settings");
    }, 800);
  };

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-background">
      {/* 顶部栏 */}
      <header className="sticky top-0 z-30 flex items-center justify-center bg-background/80 px-4 py-3 backdrop-blur-md">
        <button
          type="button"
          onClick={() => navigate("/settings")}
          className="absolute left-4 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted"
          aria-label="返回"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <span className="text-lg font-bold text-foreground" style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}>
          编辑资料
        </span>
      </header>

      {/* 内容区 */}
      <div className="flex-1 space-y-4 px-4 pt-4">
        {/* 头像区 */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <div
              className="flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold text-white"
              style={{ background: "linear-gradient(135deg,#9B72F2,#4F6EF7)" }}
            >
              明
            </div>
            <button
              type="button"
              className="absolute -bottom-1 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white shadow-md"
              aria-label="更换头像"
            >
              <Camera className="h-3.5 w-3.5" />
            </button>
          </div>
          <button
            type="button"
            className="rounded-full border border-primary/30 px-4 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            更换头像
          </button>
        </div>

        {/* 表单卡片 */}
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="divide-y divide-border">
            {/* 昵称 */}
            <div className="flex flex-col gap-1.5 px-4 py-3.5">
              <label className="text-xs font-semibold text-muted-foreground">昵称</label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="w-full bg-transparent text-sm font-medium text-foreground outline-none placeholder:text-muted-foreground/50 focus:rounded focus:ring-1 focus:ring-primary"
                placeholder="请输入昵称"
              />
            </div>

            {/* 邮箱（只读） */}
            <div className="flex flex-col gap-1.5 px-4 py-3.5">
              <label className="text-xs font-semibold text-muted-foreground">邮箱</label>
              <input
                type="email"
                value="xiaoming@email.com"
                readOnly
                className="w-full cursor-not-allowed bg-transparent text-sm font-medium text-foreground opacity-50 outline-none rounded px-0"
              />
            </div>

            {/* 手机号 */}
            <div className="flex flex-col gap-1.5 px-4 py-3.5">
              <label className="text-xs font-semibold text-muted-foreground">手机号</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-transparent text-sm font-medium text-foreground outline-none placeholder:text-muted-foreground/50 focus:rounded focus:ring-1 focus:ring-primary"
                placeholder="请输入手机号"
              />
            </div>

            {/* 性别 */}
            <button
              type="button"
              onClick={() => {
                setGender((v) => (v === "男" ? "女" : "男"));
              }}
              className="flex w-full items-center justify-between px-4 py-3.5 transition-colors hover:bg-muted/30"
            >
              <label className="text-xs font-semibold text-muted-foreground">性别</label>
              <div className="flex items-center gap-1 text-muted-foreground">
                <span className="text-sm text-foreground">{gender}</span>
                <ChevronRight className="h-4 w-4 opacity-40" />
              </div>
            </button>

            {/* 生日 */}
            <button
              type="button"
              onClick={() => setBirthday("1995-06-15")}
              className="flex w-full items-center justify-between px-4 py-3.5 transition-colors hover:bg-muted/30"
            >
              <label className="text-xs font-semibold text-muted-foreground">生日</label>
              <div className="flex items-center gap-1 text-muted-foreground">
                <span className="text-sm text-foreground">{birthday}</span>
                <ChevronRight className="h-4 w-4 opacity-40" />
              </div>
            </button>

            {/* 所在地区 */}
            <button
              type="button"
              onClick={() => setRegion("北京市")}
              className="flex w-full items-center justify-between px-4 py-3.5 transition-colors hover:bg-muted/30"
            >
              <label className="text-xs font-semibold text-muted-foreground">所在地区</label>
              <div className="flex items-center gap-1 text-muted-foreground">
                <span className="text-sm text-foreground">{region}</span>
                <ChevronRight className="h-4 w-4 opacity-40" />
              </div>
            </button>

            {/* 英语水平 */}
            <button
              type="button"
              onClick={() => setEnglishLevel("中级")}
              className="flex w-full items-center justify-between px-4 py-3.5 transition-colors hover:bg-muted/30"
            >
              <label className="text-xs font-semibold text-muted-foreground">英语水平</label>
              <div className="flex items-center gap-1 text-muted-foreground">
                <span className="text-sm text-foreground">{englishLevel}</span>
                <ChevronRight className="h-4 w-4 opacity-40" />
              </div>
            </button>
          </div>
        </div>

        {/* 保存按钮 */}
        <button
          type="button"
          onClick={handleSave}
          disabled={saved}
          className="mb-8 w-full rounded-2xl bg-primary py-3.5 text-base font-bold text-primary-foreground shadow-sm transition-all hover:opacity-90 active:opacity-80 disabled:opacity-80"
          style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
        >
          {saved ? (
            <span className="inline-flex items-center gap-2">
              <Check className="h-5 w-5" /> 保存成功
            </span>
          ) : (
            "保存修改"
          )}
        </button>
      </div>
    </div>
  );
}
