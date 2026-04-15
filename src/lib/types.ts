export type UserRole = "student" | "farmer" | "jobseeker";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  location: string;
  avatar?: string;
}

export interface Opportunity {
  id: string;
  title: string;
  type: "scheme" | "job" | "training";
  category: string;
  location: string;
  description: string;
  eligibility: string;
  deadline: string;
  provider: string;
  isNew: boolean;
  isImportant: boolean;
  targetRoles: UserRole[];
  applyLink?: string;
  contactPhone?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "info" | "success" | "warning";
}
