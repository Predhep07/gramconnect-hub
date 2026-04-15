import React from "react";
import { useApp } from "@/lib/AppContext";
import { useLanguage } from "@/lib/LanguageContext";
import { opportunities } from "@/lib/mockData";
import OpportunityCard from "./OpportunityCard";
import { Mic, Wifi, WifiOff, Bell, TrendingUp, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user, isOffline, toggleOffline, unreadCount } = useApp();
  const { t } = useLanguage();
  const navigate = useNavigate();

  if (!user) return null;

  const recommended = opportunities.filter((o) => o.targetRoles.includes(user.role)).slice(0, 4);
  const important = opportunities.filter((o) => o.isImportant && o.targetRoles.includes(user.role)).slice(0, 2);

  const roleLabel = user.role === "farmer" ? "🌾 " + t("onboarding.farmer") : user.role === "student" ? "🎓 " + t("onboarding.student") : "💼 " + t("onboarding.jobseeker");

  return (
    <div className="pb-24 animate-fade-in">
      {/* Header */}
      <div className="gradient-hero p-6 pb-10 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-primary-foreground/70 text-sm">{t("dashboard.welcome")}</p>
            <h1 className="text-2xl font-bold text-primary-foreground">{user.name} 👋</h1>
            <span className="inline-block mt-1 px-3 py-1 rounded-full bg-primary-foreground/20 text-primary-foreground text-xs font-medium">
              {roleLabel}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={toggleOffline}
              className="p-3 rounded-xl bg-primary-foreground/20 text-primary-foreground"
              title={isOffline ? "Go Online" : "Go Offline"}
            >
              {isOffline ? <WifiOff size={20} /> : <Wifi size={20} />}
            </button>
            <button
              onClick={() => navigate("/notifications")}
              className="p-3 rounded-xl bg-primary-foreground/20 text-primary-foreground relative"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center font-bold">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Voice Search */}
        <div className="flex gap-2">
          <div className="flex-1 bg-primary-foreground/20 rounded-xl p-3 flex items-center text-primary-foreground/60 text-sm">
            🔍 {t("dashboard.search")}
          </div>
          <button
            onClick={() => navigate("/opportunities")}
            className="p-3 rounded-xl bg-primary-foreground/30 text-primary-foreground"
          >
            <Mic size={20} />
          </button>
        </div>
      </div>

      {isOffline && (
        <div className="mx-4 -mt-4 p-3 rounded-xl bg-warning/20 text-accent-foreground text-sm text-center font-medium flex items-center justify-center gap-2">
          <WifiOff size={16} /> {t("dashboard.offline")}
        </div>
      )}

      {/* Quick Stats */}
      <div className="px-4 -mt-5">
        <div className="bg-card rounded-2xl shadow-card p-4 grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{recommended.length}</div>
            <div className="text-xs text-muted-foreground">{t("dashboard.foryou")}</div>
          </div>
          <div className="text-center border-x border-border">
            <div className="text-2xl font-bold text-secondary">{opportunities.filter(o => o.isNew).length}</div>
            <div className="text-xs text-muted-foreground">{t("dashboard.new")}</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">{important.length}</div>
            <div className="text-xs text-muted-foreground">{t("dashboard.important")}</div>
          </div>
        </div>
      </div>

      {/* Important */}
      {important.length > 0 && (
        <div className="px-4 mt-6">
          <div className="flex items-center gap-2 mb-3">
            <Star size={18} className="text-warning" />
            <h2 className="font-bold text-lg text-foreground">{t("dashboard.important.title")}</h2>
          </div>
          <div className="space-y-3">
            {important.map((op) => (
              <OpportunityCard key={op.id} opportunity={op} />
            ))}
          </div>
        </div>
      )}

      {/* Recommended */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp size={18} className="text-primary" />
            <h2 className="font-bold text-lg text-foreground">{t("dashboard.recommended")}</h2>
          </div>
          <button onClick={() => navigate("/opportunities")} className="text-sm text-primary font-medium">
            {t("dashboard.viewall")}
          </button>
        </div>
        <div className="space-y-3">
          {recommended.map((op) => (
            <OpportunityCard key={op.id} opportunity={op} />
          ))}
        </div>
      </div>
    </div>
  );
}
