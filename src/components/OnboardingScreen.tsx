import React, { useState } from "react";
import { useApp } from "@/lib/AppContext";
import { UserRole } from "@/lib/types";
import { GraduationCap, Tractor, Briefcase, ArrowRight, MapPin } from "lucide-react";

const roles: { value: UserRole; label: string; icon: React.ReactNode; desc: string }[] = [
  { value: "student", label: "Student", icon: <GraduationCap size={36} />, desc: "Find scholarships, courses & training" },
  { value: "farmer", label: "Farmer", icon: <Tractor size={36} />, desc: "Government schemes, subsidies & support" },
  { value: "jobseeker", label: "Job Seeker", icon: <Briefcase size={36} />, desc: "Local jobs, skill programs & careers" },
];

const locationOptions = ["Uttar Pradesh", "Bihar", "Maharashtra", "Rajasthan", "Delhi", "Other"];

export default function OnboardingScreen() {
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [customLocation, setCustomLocation] = useState("");

  const finalLocation = location === "Other" ? customLocation : location;
  const handleFinish = () => {
    if (selectedRole && name && finalLocation) {
      completeOnboarding(selectedRole, name, finalLocation);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 gradient-hero">
      {step === 0 && (
        <div className="w-full max-w-md animate-fade-in text-center">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary-foreground mb-2">🌱 GramConnect</h1>
            <p className="text-primary-foreground/80 text-lg">Your bridge to local opportunities</p>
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
                  <div className="font-semibold text-lg text-foreground">{r.label}</div>
                  <div className="text-sm text-muted-foreground">{r.desc}</div>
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
            <h2 className="text-2xl font-bold text-foreground mb-6">Tell us about you</h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full p-4 rounded-xl border border-border bg-background text-foreground text-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  <MapPin size={14} className="inline mr-1" />Your Location
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {locationOptions.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => setLocation(loc)}
                      className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                        location === loc
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/50"
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
                {location === "Other" && (
                  <input
                    type="text"
                    value={customLocation}
                    onChange={(e) => setCustomLocation(e.target.value)}
                    placeholder="Enter your country/location"
                    className="w-full mt-3 p-4 rounded-xl border border-border bg-background text-foreground text-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                )}
              </div>
              <button
                onClick={handleFinish}
                disabled={!name || !finalLocation}
                className="w-full p-4 rounded-xl gradient-primary text-primary-foreground text-lg font-semibold disabled:opacity-50 transition-all hover:opacity-90"
              >
                Get Started →
              </button>
              <button onClick={() => setStep(0)} className="w-full text-center text-sm text-muted-foreground hover:text-foreground">
                ← Back
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
