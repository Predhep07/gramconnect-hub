import React from "react";
import ProfilePage from "@/components/ProfilePage";
import BottomNav from "@/components/BottomNav";

export default function ProfileRoute() {
  return (
    <div className="max-w-lg mx-auto min-h-screen bg-background">
      <ProfilePage />
      <BottomNav />
    </div>
  );
}
