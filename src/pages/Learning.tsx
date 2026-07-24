import { Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LevelCard from "@/components/LevelCard";
import StatsGrid from "@/components/StatsGrid";
import Badges from "@/components/Badges";
import WeekChart from "@/components/WeekChart";

export default function Learning() {
  const navigate = useNavigate();
  return (
    <div>
      {/* Header */}
      <header className="animate-fade-up flex items-center justify-between px-5 pt-6 pb-2">
        <h1 className="font-display text-[22px] font-bold text-foreground">个人中心</h1>
        <button
          type="button"
          onClick={() => navigate("/settings")}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card"
          aria-label="设置"
        >
          <Settings className="h-[18px] w-[18px] text-muted-foreground" />
        </button>
      </header>

      {/* 等级进度卡 */}
      <div className="mt-3 px-5">
        <LevelCard />
      </div>

      {/* 数据统计网格 */}
      <div className="mt-4">
        <StatsGrid />
      </div>

      {/* 成就徽章 */}
      <div className="mt-5">
        <Badges />
      </div>

      {/* 本周学习图 */}
      <div className="mt-5 px-5">
        <WeekChart />
      </div>

      <div className="h-20" />
    </div>
  );
}
