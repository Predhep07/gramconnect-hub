import React, { useState, useRef, useEffect } from "react";
import { useApp } from "@/lib/AppContext";
import { useLanguage } from "@/lib/LanguageContext";
import { UserRole } from "@/lib/types";
import { indianStates } from "@/lib/indianStates";
import { GraduationCap, Tractor, Briefcase, ArrowRight, MapPin, ChevronDown } from "lucide-react";

export default function OnboardingScreen() {
  const { completeOnboarding } = useApp();
  const { t } = useLanguage();
  const [step, setStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [locationSearch, setLocationSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const roles: { value: UserRole; labelKey: string; icon: React.ReactNode; descKey: string }[] = [
    { value: "student", labelKey: "onboarding.student", icon: <GraduationCap size={36} />, descKey: "onboarding.student.desc" },
    { value: "farmer", labelKey: "onboarding.farmer", icon: <Tractor size={36} />, descKey: "onboarding.farmer.desc" },
    { value: "jobseeker", labelKey: "onboarding.jobseeker", icon: <Briefcase size={36} />, descKey: "onboarding.jobseeker.desc" },
  ];

  const filteredStates = indianStates.filter((s) =>
    s.toLowerCase().includes(locationSearch.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleFinish = () => {
    if (selectedRole && name && location) {
      completeOnboarding(selectedRole, name, location);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 gradient-hero">
      {step === 0 && (
        <div className="w-full max-w-md animate-fade-in text-center">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary-foreground mb-2">{t("app.name")}</h1>
            <p className="text-primary-foreground/80 text-lg">{t("app.tagline")}</p>
          </div>
          <div className="space-y-4">
            {roles.map((r) => (
              <button
                key={r.value}
                onClick={() => { setSelectedRole(r.value); setStep(1); }}
                className="w-full flex items-center gap-4 p-5 bg-card rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 text-left group"
              >
                <div className="p-3 rounded-xl bg-muted text-primary group-hover:gradient-primary group-hover:text-primary-foreground transition-all">
                  {r.icon}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-lg text-foreground">{t(r.labelKey)}</div>
                  <div className="text-sm text-muted-foreground">{t(r.descKey)}</div>
                </div>
                <ArrowRight size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="w-full max-w-md animate-fade-in">
          <div className="bg-card rounded-2xl p-8 shadow-card">
            <h2 className="text-2xl font-bold text-foreground mb-6">{t("onboarding.about")}</h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">{t("onboarding.name")}</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("onboarding.name.placeholder")}
                  className="w-full p-4 rounded-xl border border-border bg-background text-foreground text-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div ref={dropdownRef} className="relative">
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  <MapPin size={14} className="inline mr-1" />{t("onboarding.location")}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={showDropdown ? locationSearch : location}
                    onChange={(e) => {
                      setLocationSearch(e.target.value);
                      setShowDropdown(true);
                    }}
                    onFocus={() => {
                      setShowDropdown(true);
                      setLocationSearch("");
                    }}
                    placeholder={t("onboarding.location.placeholder")}
                    className="w-full p-4 pr-10 rounded-xl border border-border bg-background text-foreground text-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <ChevronDown size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                </div>
                {showDropdown && (
                  <div className="absolute z-50 w-full mt-1 bg-card border border-border rounded-xl shadow-lg max-h-60 overflow-y-auto">
                    {filteredStates.length === 0 ? (
                      <div className="p-3 text-sm text-muted-foreground text-center">No state found</div>
                    ) : (
                      filteredStates.map((state) => (
                        <button
                          key={state}
                          onClick={() => {
                            setLocation(state);
                            setLocationSearch("");
                            setShowDropdown(false);
                          }}
                          className={`w-full text-left px-4 py-3 text-sm hover:bg-muted transition-colors ${
                            location === state ? "bg-primary/10 text-primary font-medium" : "text-foreground"
                          }`}
                        >
                          {state}
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
              <button
                onClick={handleFinish}
                disabled={!name || !location}
                className="w-full p-4 rounded-xl gradient-primary text-primary-foreground text-lg font-semibold disabled:opacity-50 transition-all hover:opacity-90"
              >
                {t("onboarding.getstarted")}
              </button>
              <button onClick={() => setStep(0)} className="w-full text-center text-sm text-muted-foreground hover:text-foreground">
                {t("onboarding.back")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
