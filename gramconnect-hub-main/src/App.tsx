import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppProvider } from "@/lib/AppContext";
import { LanguageProvider } from "@/lib/LanguageContext";
import Index from "./pages/Index.tsx";
import OpportunitiesRoute from "./pages/Opportunities.tsx";
import OpportunityDetailRoute from "./pages/OpportunityDetailRoute.tsx";
import NotificationsRoute from "./pages/Notifications.tsx";
import ProfileRoute from "./pages/Profile.tsx";
import AIChatRoute from "./pages/AIChat.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <AppProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/opportunities" element={<OpportunitiesRoute />} />
              <Route path="/opportunity/:id" element={<OpportunityDetailRoute />} />
              <Route path="/notifications" element={<NotificationsRoute />} />
              <Route path="/profile" element={<ProfileRoute />} />
              <Route path="/ai-chat" element={<AIChatRoute />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AppProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
