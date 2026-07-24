import { useNavigate } from "react-router-dom";
import {
  Mic,
  MessageCircle,
  Zap,
  Headphones,
  Bot,
  type LucideIcon,
} from "lucide-react";
import { quickActions } from "@/data/mock";

const iconMap: Record<string, LucideIcon> = {
  mic: Mic,
  "message-circle": MessageCircle,
  zap: Zap,
  headphones: Headphones,
  bot: Bot,
};

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <section className="mb-5 px-5 animate-fade-up" style={{ animationDelay: "120ms" }}>
      <div className="grid grid-cols-4 gap-3">
        {quickActions.map((action) => {
          const Icon = iconMap[action.iconKey];
          return (
            <button
              key={action.id}
              type="button"
              onClick={() => navigate(action.route)}
              className="flex flex-col items-center gap-2 focus:outline-none"
            >
              <div
                className="bounce-hover flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl shadow-md"
                style={{ background: action.gradient }}
              >
                <Icon className="h-6 w-6 text-white" />
              </div>
              <span className="text-xs font-semibold text-foreground">
                {action.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
