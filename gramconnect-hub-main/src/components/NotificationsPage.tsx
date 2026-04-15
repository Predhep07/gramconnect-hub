import React from "react";
import { useApp } from "@/lib/AppContext";
import { useLanguage } from "@/lib/LanguageContext";
import { Bell, Info, AlertTriangle, CheckCircle } from "lucide-react";

const iconMap = {
  info: <Info size={20} className="text-info" />,
  success: <CheckCircle size={20} className="text-success" />,
  warning: <AlertTriangle size={20} className="text-warning" />,
};

export default function NotificationsPage() {
  const { notifications, markNotificationRead } = useApp();
  const { t } = useLanguage();

  return (
    <div className="pb-24 animate-fade-in">
      <div className="p-4 bg-card border-b border-border sticky top-0 z-10">
        <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Bell size={22} /> {t("notifications.title")}
        </h1>
      </div>

      <div className="p-4 space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">🔔</div>
            <p className="text-muted-foreground">{t("notifications.empty")}</p>
          </div>
        ) : (
          notifications.map((n) => (
            <button
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                n.read ? "bg-card border-border" : "bg-primary/5 border-primary/20 shadow-card"
              }`}
            >
              <div className="flex gap-3">
                <div className="mt-0.5">{iconMap[n.type]}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm text-foreground">{n.title}</h3>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-primary" />}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-2">{n.time}</p>
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
