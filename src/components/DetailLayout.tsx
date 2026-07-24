import type { ReactNode } from "react";

/**
 * 详情页布局：不显示底部导航，全屏独立浏览
 * 用于所有二级/三级页面（课程详情、外教详情、消息、设置等）
 */
export default function DetailLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto w-full max-w-md pb-8">{children}</main>
    </div>
  );
}
