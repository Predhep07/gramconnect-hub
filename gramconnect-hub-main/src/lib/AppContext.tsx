import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User, UserRole, Notification } from "./types";
import { notifications as mockNotifications } from "./mockData";

interface AppState {
  user: User | null;
  isOnboarded: boolean;
  isOffline: boolean;
  notifications: Notification[];
  setUser: (user: User | null) => void;
  completeOnboarding: (role: UserRole, name: string, location: string) => void;
  toggleOffline: () => void;
  markNotificationRead: (id: string) => void;
  addNotification: (n: Notification) => void;
  unreadCount: number;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("gramconnect_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [isOffline, setIsOffline] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  useEffect(() => {
    if (user) localStorage.setItem("gramconnect_user", JSON.stringify(user));
    else localStorage.removeItem("gramconnect_user");
  }, [user]);

  const completeOnboarding = (role: UserRole, name: string, location: string) => {
    setUser({ id: "1", name, role, location });
  };

  const toggleOffline = () => setIsOffline((p) => !p);

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const addNotification = (n: Notification) => {
    setNotifications((prev) => [n, ...prev]);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        user,
        isOnboarded: !!user,
        isOffline,
        notifications,
        setUser,
        completeOnboarding,
        toggleOffline,
        markNotificationRead,
        addNotification,
        unreadCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
