import React from "react";
import OpportunityDetail from "@/components/OpportunityDetail";
import BottomNav from "@/components/BottomNav";

export default function OpportunityDetailRoute() {
  return (
    <div className="max-w-lg mx-auto min-h-screen bg-background">
      <OpportunityDetail />
      <BottomNav />
    </div>
  );
}
