import React from "react";
import { useApp } from "@/lib/AppContext";
import OnboardingScreen from "@/components/OnboardingScreen";
import Dashboard from "@/components/Dashboard";
import BottomNav from "@/components/BottomNav";

export default function Index() {
  const { isOnboarded } = useApp();

  if (!isOnboarded) return <OnboardingScreen />;

  return (
    <div className="max-w-lg mx-auto min-h-screen bg-background">
      <Dashboard />
      <BottomNav />
    </div>
  );
}
