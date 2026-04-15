import React from "react";
import { Opportunity } from "@/lib/types";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const typeColors: Record<string, string> = {
  scheme: "bg-primary/15 text-primary",
  job: "bg-secondary/15 text-secondary",
  training: "bg-warning/20 text-accent-foreground",
};

const typeLabels: Record<string, string> = {
  scheme: "Scheme",
  job: "Job",
  training: "Training",
};

export default function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/opportunity/${opportunity.id}`)}
      className="w-full text-left bg-card rounded-2xl p-4 shadow-card hover:shadow-card-hover transition-all duration-300 group border border-border/50"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex gap-2 flex-wrap">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${typeColors[opportunity.type]}`}>
            {typeLabels[opportunity.type]}
          </span>
          {opportunity.isNew && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary text-primary-foreground">
              ✨ New
            </span>
          )}
          {opportunity.isImportant && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-warning/20 text-accent-foreground">
              ⭐ Important
            </span>
          )}
        </div>
        <ArrowRight size={18} className="text-muted-foreground group-hover:text-primary transition-colors mt-1" />
      </div>
      <h3 className="font-bold text-foreground text-base mb-1 group-hover:text-primary transition-colors">
        {opportunity.title}
      </h3>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{opportunity.description}</p>
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <MapPin size={12} /> {opportunity.location}
        </span>
        <span className="flex items-center gap-1">
          <Clock size={12} /> {opportunity.deadline}
        </span>
      </div>
    </button>
  );
}
