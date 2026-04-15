import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { opportunities } from "@/lib/mockData";
import { useApp } from "@/lib/AppContext";
import { ArrowLeft, MapPin, Clock, Phone, ExternalLink, Share2, Bookmark, AlertCircle } from "lucide-react";

export default function OpportunityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addNotification } = useApp();
  const [showSMS, setShowSMS] = useState(false);
  const [saved, setSaved] = useState(false);

  const op = opportunities.find((o) => o.id === id);
  if (!op) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Opportunity not found</p>
      </div>
    );
  }

  const handleCall = () => {
    // Simulate missed call → SMS
    setTimeout(() => {
      setShowSMS(true);
      addNotification({
        id: Date.now().toString(),
        title: "SMS Notification",
        message: `Missed call detected. Details of "${op.title}" sent via SMS to your registered number.`,
        time: "Just now",
        read: false,
        type: "info",
      });
    }, 1500);
  };

  const typeColors: Record<string, string> = {
    scheme: "bg-primary/15 text-primary",
    job: "bg-secondary/15 text-secondary",
    training: "bg-warning/20 text-accent-foreground",
  };

  return (
    <div className="pb-24 animate-fade-in">
      {/* Header */}
      <div className="gradient-hero p-6 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate(-1)} className="p-2 rounded-xl bg-primary-foreground/20 text-primary-foreground">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-bold text-primary-foreground flex-1">Details</h1>
          <button onClick={() => setSaved(!saved)} className={`p-2 rounded-xl ${saved ? 'bg-warning' : 'bg-primary-foreground/20'} text-primary-foreground`}>
            <Bookmark size={20} fill={saved ? "currentColor" : "none"} />
          </button>
          <button className="p-2 rounded-xl bg-primary-foreground/20 text-primary-foreground">
            <Share2 size={20} />
          </button>
        </div>

        <div className="flex gap-2 mb-3 flex-wrap">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${typeColors[op.type]}`}>
            {op.type.charAt(0).toUpperCase() + op.type.slice(1)}
          </span>
          {op.isNew && <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary-foreground text-primary">✨ New</span>}
          {op.isImportant && <span className="px-3 py-1 rounded-full text-xs font-semibold bg-warning text-accent-foreground">⭐ Important</span>}
        </div>
        <h2 className="text-2xl font-bold text-primary-foreground">{op.title}</h2>
        <p className="text-primary-foreground/70 mt-1">{op.provider}</p>
      </div>

      {/* Info Cards */}
      <div className="px-4 -mt-4 grid grid-cols-2 gap-3 mb-6">
        <div className="bg-card rounded-xl p-4 shadow-card text-center">
          <MapPin size={20} className="mx-auto mb-1 text-primary" />
          <p className="text-xs text-muted-foreground">Location</p>
          <p className="text-sm font-semibold text-foreground">{op.location}</p>
        </div>
        <div className="bg-card rounded-xl p-4 shadow-card text-center">
          <Clock size={20} className="mx-auto mb-1 text-warning" />
          <p className="text-xs text-muted-foreground">Deadline</p>
          <p className="text-sm font-semibold text-foreground">{op.deadline}</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 space-y-5">
        <div>
          <h3 className="font-bold text-foreground mb-2">Description</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{op.description}</p>
        </div>
        <div>
          <h3 className="font-bold text-foreground mb-2">Eligibility</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{op.eligibility}</p>
        </div>
        <div>
          <h3 className="font-bold text-foreground mb-2">Category</h3>
          <span className="px-3 py-1.5 rounded-lg bg-muted text-sm text-muted-foreground">{op.category}</span>
        </div>
      </div>

      {/* SMS Simulation */}
      {showSMS && (
        <div className="mx-4 mt-4 p-4 bg-info/10 rounded-xl border border-info/30 animate-slide-up">
          <div className="flex items-start gap-3">
            <AlertCircle size={20} className="text-info mt-0.5" />
            <div>
              <p className="font-semibold text-sm text-foreground">SMS Sent!</p>
              <p className="text-xs text-muted-foreground mt-1">
                Missed call detected. Details about "{op.title}" have been sent to your registered mobile number via SMS.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="px-4 mt-6 space-y-3">
        <button className="w-full p-4 rounded-xl gradient-primary text-primary-foreground text-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all">
          <ExternalLink size={20} /> Apply Now
        </button>
        {op.contactPhone && (
          <button
            onClick={handleCall}
            className="w-full p-4 rounded-xl bg-secondary text-secondary-foreground text-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all"
          >
            <Phone size={20} /> Call: {op.contactPhone}
          </button>
        )}
      </div>
    </div>
  );
}
