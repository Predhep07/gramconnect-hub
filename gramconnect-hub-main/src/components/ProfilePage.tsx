import React, { useState } from "react";
import { useApp } from "@/lib/AppContext";
import { useLanguage } from "@/lib/LanguageContext";
import { Language } from "@/lib/translations";
import { User, MapPin, Shield, LogOut, Wifi, WifiOff, ChevronRight, Globe, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const { user, setUser, isOffline, toggleOffline } = useApp();
  const { t, language, setLanguage, languageNames } = useLanguage();
  const navigate = useNavigate();
  const [showLangPicker, setShowLangPicker] = useState(false);

  if (!user) return null;

  const roleEmoji = user.role === "farmer" ? "🌾" : user.role === "student" ? "🎓" : "💼";
  const roleLabel = user.role === "farmer" ? t("onboarding.farmer") : user.role === "student" ? t("onboarding.student") : t("onboarding.jobseeker");

  return (
    <div className="pb-24 animate-fade-in">
      {/* Profile Header */}
      <div className="gradient-hero p-6 pb-10 rounded-b-3xl text-center">
        <div className="w-20 h-20 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-3 text-4xl">
          {roleEmoji}
        </div>
        <h1 className="text-2xl font-bold text-primary-foreground">{user.name}</h1>
        <div className="flex items-center justify-center gap-2 text-primary-foreground/70 mt-1">
          <MapPin size={14} /> {user.location}
        </div>
        <span className="inline-block mt-2 px-4 py-1 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-medium">
          {roleLabel}
        </span>
      </div>

      {/* Settings */}
      <div className="px-4 -mt-4 space-y-3">
        <div className="bg-card rounded-2xl shadow-card overflow-hidden">
          <button
            onClick={toggleOffline}
            className="w-full flex items-center gap-4 p-4 hover:bg-muted transition-colors"
          >
            {isOffline ? <WifiOff size={22} className="text-warning" /> : <Wifi size={22} className="text-primary" />}
            <div className="flex-1 text-left">
              <p className="font-medium text-foreground">{t("profile.offline")}</p>
              <p className="text-xs text-muted-foreground">{isOffline ? t("profile.offline.active") : t("profile.offline.inactive")}</p>
            </div>
            <div className={`w-11 h-6 rounded-full transition-colors ${isOffline ? "bg-primary" : "bg-border"} relative`}>
              <div className={`w-5 h-5 rounded-full bg-card absolute top-0.5 transition-transform ${isOffline ? "translate-x-5" : "translate-x-0.5"}`} />
            </div>
          </button>

          <div className="border-t border-border" />

          {/* Language Picker */}
          <button
            onClick={() => setShowLangPicker(!showLangPicker)}
            className="w-full flex items-center gap-4 p-4 hover:bg-muted transition-colors"
          >
            <Globe size={22} className="text-primary" />
            <div className="flex-1 text-left">
              <p className="font-medium text-foreground">{t("profile.language")}</p>
              <p className="text-xs text-muted-foreground">{languageNames[language]}</p>
            </div>
            <ChevronRight size={18} className={`text-muted-foreground transition-transform ${showLangPicker ? "rotate-90" : ""}`} />
          </button>

          {showLangPicker && (
            <div className="px-4 pb-4 grid grid-cols-2 gap-2">
              {(Object.entries(languageNames) as [Language, string][]).map(([code, name]) => (
                <button
                  key={code}
                  onClick={() => { setLanguage(code); setShowLangPicker(false); }}
                  className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    language === code
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          )}

          <div className="border-t border-border" />

          <button
            onClick={() => navigate("/ai-chat")}
            className="w-full flex items-center gap-4 p-4 hover:bg-muted transition-colors"
          >
            <MessageCircle size={22} className="text-secondary" />
            <div className="flex-1 text-left">
              <p className="font-medium text-foreground">{t("ai.title")}</p>
              <p className="text-xs text-muted-foreground">Ask questions about opportunities</p>
            </div>
            <ChevronRight size={18} className="text-muted-foreground" />
          </button>

          <div className="border-t border-border" />

          <button className="w-full flex items-center gap-4 p-4 hover:bg-muted transition-colors">
            <Shield size={22} className="text-secondary" />
            <div className="flex-1 text-left">
              <p className="font-medium text-foreground">{t("profile.privacy")}</p>
              <p className="text-xs text-muted-foreground">{t("profile.privacy.desc")}</p>
            </div>
            <ChevronRight size={18} className="text-muted-foreground" />
          </button>

          <div className="border-t border-border" />

          <button className="w-full flex items-center gap-4 p-4 hover:bg-muted transition-colors">
            <User size={22} className="text-primary" />
            <div className="flex-1 text-left">
              <p className="font-medium text-foreground">{t("profile.edit")}</p>
              <p className="text-xs text-muted-foreground">{t("profile.edit.desc")}</p>
            </div>
            <ChevronRight size={18} className="text-muted-foreground" />
          </button>
        </div>

        <button
          onClick={() => { localStorage.removeItem("gramconnect_user"); setUser(null); }}
          className="w-full flex items-center justify-center gap-2 p-4 rounded-xl border border-destructive/30 text-destructive hover:bg-destructive/5 transition-colors font-medium"
        >
          <LogOut size={18} /> {t("profile.logout")}
        </button>

        <p className="text-center text-xs text-muted-foreground pt-4">
          GramConnect v1.0 • Made with ❤️ for Rural India
        </p>
      </div>
    </div>
  );
}
