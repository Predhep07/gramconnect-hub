import React, { useState } from "react";
import { useApp } from "@/lib/AppContext";
import { opportunities, categories, locations } from "@/lib/mockData";
import OpportunityCard from "./OpportunityCard";
import { Search, Mic, Filter, X } from "lucide-react";

export default function OpportunitiesPage() {
  const { user } = useApp();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [location, setLocation] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  let filtered = opportunities;

  if (user) {
    // Prioritize user role but show all
    filtered = [
      ...opportunities.filter((o) => o.targetRoles.includes(user.role)),
      ...opportunities.filter((o) => !o.targetRoles.includes(user.role)),
    ].filter((o, i, arr) => arr.findIndex((x) => x.id === o.id) === i);
  }

  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(
      (o) => o.title.toLowerCase().includes(s) || o.description.toLowerCase().includes(s) || o.category.toLowerCase().includes(s)
    );
  }
  if (category !== "all") filtered = filtered.filter((o) => o.category === category);
  if (location) filtered = filtered.filter((o) => o.location === location);
  if (typeFilter) filtered = filtered.filter((o) => o.type === typeFilter);

  return (
    <div className="pb-24 animate-fade-in">
      <div className="p-4 bg-card border-b border-border sticky top-0 z-10">
        <h1 className="text-xl font-bold text-foreground mb-3">Opportunities</h1>
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search opportunities..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button className="p-3 rounded-xl bg-muted text-primary">
            <Mic size={20} />
          </button>
          <button onClick={() => setShowFilters(!showFilters)} className="p-3 rounded-xl bg-muted text-primary relative">
            <Filter size={20} />
            {(category !== "all" || location || typeFilter) && (
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary" />
            )}
          </button>
        </div>

        {showFilters && (
          <div className="mt-3 p-4 bg-muted rounded-xl space-y-3 animate-fade-in">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm text-foreground">Filters</span>
              <button onClick={() => { setCategory("all"); setLocation(""); setTypeFilter(""); }} className="text-xs text-primary">
                Clear All
              </button>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Type</label>
              <div className="flex gap-2">
                {["", "scheme", "job", "training"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTypeFilter(t)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      typeFilter === t ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground border border-border"
                    }`}
                  >
                    {t || "All"}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Location</label>
              <div className="flex gap-2 flex-wrap">
                {["", ...locations].map((l) => (
                  <button
                    key={l}
                    onClick={() => setLocation(l)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      location === l ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground border border-border"
                    }`}
                  >
                    {l || "All"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Category chips */}
      <div className="px-4 py-3 overflow-x-auto flex gap-2 no-scrollbar">
        {categories.map((c) => (
          <button
            key={c.value}
            onClick={() => setCategory(c.value)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              category === c.value ? "gradient-primary text-primary-foreground shadow-card" : "bg-card text-muted-foreground border border-border"
            }`}
          >
            {c.icon} {c.label}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="px-4 space-y-3">
        <p className="text-sm text-muted-foreground">{filtered.length} opportunities found</p>
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-muted-foreground">No opportunities found</p>
            <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
          </div>
        ) : (
          filtered.map((op) => <OpportunityCard key={op.id} opportunity={op} />)
        )}
      </div>
    </div>
  );
}
