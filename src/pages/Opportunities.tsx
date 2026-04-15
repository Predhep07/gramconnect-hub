import React from "react";
import OpportunitiesPage from "@/components/OpportunitiesPage";
import BottomNav from "@/components/BottomNav";

export default function OpportunitiesRoute() {
  return (
    <div className="max-w-lg mx-auto min-h-screen bg-background">
      <OpportunitiesPage />
      <BottomNav />
    </div>
  );
}
