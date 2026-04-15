import React, { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { useApp } from "@/lib/AppContext";
import { ArrowLeft, Send, Bot, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { opportunities } from "@/lib/mockData";

interface Message {
  role: "user" | "assistant";
  content: string;
}

function getAIResponse(query: string, userRole: string, userLocation: string): string {
  const q = query.toLowerCase();
  const relevant = opportunities.filter(o => 
    o.title.toLowerCase().includes(q) || 
    o.description.toLowerCase().includes(q) || 
    o.category.toLowerCase().includes(q) ||
    o.type.toLowerCase().includes(q) ||
    o.location.toLowerCase().includes(q) ||
    o.targetRoles.some(r => q.includes(r))
  );

  if (q.includes("scheme") || q.includes("योजना")) {
    const schemes = opportunities.filter(o => o.type === "scheme");
    return `Here are the available schemes:\n\n${schemes.map(s => `• **${s.title}** (${s.location})\n  ${s.description.slice(0, 100)}...\n  Deadline: ${s.deadline}`).join("\n\n")}`;
  }
  if (q.includes("job") || q.includes("work") || q.includes("naukri") || q.includes("नौकरी")) {
    const jobs = opportunities.filter(o => o.type === "job");
    return `Here are available job opportunities:\n\n${jobs.map(j => `• **${j.title}** (${j.location})\n  ${j.description.slice(0, 100)}...\n  Deadline: ${j.deadline}`).join("\n\n")}`;
  }
  if (q.includes("training") || q.includes("course") || q.includes("प्रशिक्षण")) {
    const training = opportunities.filter(o => o.type === "training");
    return `Here are training programs available:\n\n${training.map(t => `• **${t.title}** (${t.location})\n  ${t.description.slice(0, 100)}...\n  Deadline: ${t.deadline}`).join("\n\n")}`;
  }
  if (q.includes("help") || q.includes("what") || q.includes("how") || q.includes("मदद")) {
    return `I can help you with:\n\n• **Government Schemes** - PM-KISAN, crop insurance, subsidies\n• **Jobs** - Rural BPO, MGNREGA, local employment\n• **Training** - Digital marketing, organic farming, health worker training\n• **Education** - Laptop schemes, scholarships\n\nJust ask me about any topic! For example: "Show me schemes for farmers" or "What jobs are available?"`;
  }
  if (q.includes("farmer") || q.includes("kisan") || q.includes("किसान")) {
    const farmerOps = opportunities.filter(o => o.targetRoles.includes("farmer"));
    return `Here are opportunities for farmers:\n\n${farmerOps.map(o => `• **${o.title}** - ${o.type} (${o.location})\n  ${o.description.slice(0, 80)}...`).join("\n\n")}`;
  }
  if (q.includes("student") || q.includes("छात्र")) {
    const studentOps = opportunities.filter(o => o.targetRoles.includes("student"));
    return `Here are opportunities for students:\n\n${studentOps.map(o => `• **${o.title}** - ${o.type} (${o.location})\n  ${o.description.slice(0, 80)}...`).join("\n\n")}`;
  }
  if (relevant.length > 0) {
    return `I found these related opportunities:\n\n${relevant.slice(0, 5).map(o => `• **${o.title}** - ${o.type} (${o.location})\n  ${o.description.slice(0, 80)}...`).join("\n\n")}`;
  }

  const personalRecs = opportunities.filter(o => o.targetRoles.includes(userRole as any)).slice(0, 3);
  return `I'm your GramConnect AI assistant! Based on your profile (${userRole} from ${userLocation}), here are some recommendations:\n\n${personalRecs.map(o => `• **${o.title}** (${o.location}) - ${o.description.slice(0, 60)}...`).join("\n\n")}\n\nYou can ask me about schemes, jobs, training, or any specific topic!`;
}

export default function AIChatPage() {
  const { t } = useLanguage();
  const { user } = useApp();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: `Hello${user ? ` ${user.name}` : ""}! 👋 I'm your GramConnect AI assistant. I can help you find government schemes, jobs, training programs, and more. What would you like to know?` }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    const userMsg: Message = { role: "user", content: input.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    setTimeout(() => {
      const response = getAIResponse(input.trim(), user?.role || "student", user?.location || "All India");
      setMessages(prev => [...prev, { role: "assistant", content: response }]);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="flex flex-col h-screen max-h-screen">
      {/* Header */}
      <div className="gradient-hero p-4 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 rounded-xl bg-primary-foreground/20 text-primary-foreground">
          <ArrowLeft size={20} />
        </button>
        <Bot size={24} className="text-primary-foreground" />
        <h1 className="text-lg font-bold text-primary-foreground">{t("ai.title")}</h1>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            {msg.role === "assistant" && (
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Bot size={16} className="text-primary" />
              </div>
            )}
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${
              msg.role === "user"
                ? "bg-primary text-primary-foreground rounded-br-md"
                : "bg-card border border-border text-foreground rounded-bl-md"
            }`}>
              {msg.content}
            </div>
            {msg.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <User size={16} className="text-secondary" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Bot size={16} className="text-primary" />
            </div>
            <div className="bg-card border border-border rounded-2xl rounded-bl-md p-3 text-sm text-muted-foreground">
              Thinking...
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 bg-card border-t border-border pb-safe">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder={t("ai.placeholder")}
            className="flex-1 p-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-3 rounded-xl gradient-primary text-primary-foreground disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
