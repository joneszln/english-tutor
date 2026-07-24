import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  right?: ReactNode;
  onBack?: () => void;
  backTo?: string;
  sticky?: boolean;
}

/**
 * 详情页通用顶部栏：返回按钮 + 标题 + 右侧自定义内容
 * 用于所有从主Tab页进入的二级/三级页面
 */
export default function PageHeader({
  title,
  right,
  onBack,
  backTo,
  sticky = true,
}: PageHeaderProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (backTo) {
      navigate(backTo);
    } else {
      navigate(-1);
    }
  };

  return (
    <div
      className={`flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-md z-30 ${
        sticky ? "sticky top-0" : ""
      }`}
    >
      <button
        type="button"
        onClick={handleBack}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card shadow-sm transition-transform active:scale-95"
        aria-label="返回"
      >
        <ArrowLeft className="h-5 w-5 text-foreground" />
      </button>
      <h1
        className="flex-1 truncate px-2 text-center text-base font-bold text-foreground"
        style={{ fontFamily: "'Fredoka','Nunito',sans-serif" }}
      >
        {title}
      </h1>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center">
        {right}
      </div>
    </div>
  );
}
