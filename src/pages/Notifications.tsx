import React from "react";
import NotificationsPage from "@/components/NotificationsPage";
import BottomNav from "@/components/BottomNav";

export default function NotificationsRoute() {
  return (
    <div className="max-w-lg mx-auto min-h-screen bg-background">
      <NotificationsPage />
      <BottomNav />
    </div>
  );
}
