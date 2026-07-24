import type { ReactNode } from "react";
import BottomNav from "@/components/BottomNav";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <BottomNav />
      {/* 移动端：max-w-md 居中；桌面端：避开侧边栏并放宽 */}
      <main className="mx-auto w-full max-w-md pb-24 lg:ml-64 lg:max-w-5xl lg:px-10 lg:pb-12 lg:pt-8">
        {children}
      </main>
    </div>
  );
}
