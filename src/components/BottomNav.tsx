import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Home, Search, Bell, User, MessageCircle } from "lucide-react";
import { useApp } from "@/lib/AppContext";
import { useLanguage } from "@/lib/LanguageContext";

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { unreadCount } = useApp();
  const { t } = useLanguage();

  const tabs = [
    { path: "/", icon: Home, label: t("nav.home") },
    { path: "/opportunities", icon: Search, label: t("nav.explore") },
    { path: "/ai-chat", icon: MessageCircle, label: "AI" },
    { path: "/notifications", icon: Bell, label: t("nav.alerts") },
    { path: "/profile", icon: User, label: t("nav.profile") },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50 pb-safe">
      <div className="max-w-lg mx-auto flex">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          const Icon = tab.icon;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`flex-1 flex flex-col items-center py-3 gap-1 transition-colors relative ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <div className="relative">
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                {tab.label === t("nav.alerts") && unreadCount > 0 && (
                  <span className="absolute -top-1 -right-2 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[10px] flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">{tab.label}</span>
              {isActive && <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
