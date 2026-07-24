import { NavLink } from "react-router-dom";
import { Home, BookOpen, Users, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", navKey: "home", label: "首页", icon: Home },
  { to: "/courses", navKey: "courses", label: "课程", icon: BookOpen },
  { to: "/tutors", navKey: "tutors", label: "外教", icon: Users },
  { to: "/learning", navKey: "learning", label: "我的", icon: GraduationCap },
];

export default function BottomNav() {
  return (
    <>
      {/* 移动端底部导航 */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md lg:hidden">
        <div className="mx-auto grid h-16 max-w-md grid-cols-4">
          {navItems.map(({ to, navKey, label, icon: Icon }) => (
            <NavLink
              key={navKey}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                cn(
                  "flex h-full min-w-0 flex-col items-center justify-center gap-0.5 px-1 transition-colors",
                  isActive
                    ? "font-bold text-primary"
                    : "text-muted-foreground",
                )
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="max-w-full truncate text-[11px] leading-none whitespace-nowrap">
                {label}
              </span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* 桌面端侧边导航 */}
      <aside className="fixed left-0 top-0 z-50 hidden h-full w-64 flex-col border-r border-border bg-card/95 backdrop-blur-md lg:flex">
        <div className="flex items-center gap-3 px-6 py-7">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-lg font-bold text-white"
            style={{ background: "linear-gradient(135deg, #4F6EF7, #9B72F2)" }}
          >
            E
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">英语助教</p>
            <h1 className="font-display text-lg font-bold leading-tight text-foreground">
              English Tutor
            </h1>
          </div>
        </div>
        <nav className="mt-2 flex flex-1 flex-col gap-1 px-4">
          {navItems.map(({ to, navKey, label, icon: Icon }) => (
            <NavLink
              key={navKey}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-6">
          <div
            className="rounded-2xl p-4"
            style={{
              background: "linear-gradient(135deg, #4F6EF7, #9B72F2)",
            }}
          >
            <p className="text-sm font-bold text-white">连续学习 15 天 🔥</p>
            <p className="mt-1 text-xs text-white/70">再坚持5天解锁新成就</p>
          </div>
        </div>
      </aside>
    </>
  );
}
