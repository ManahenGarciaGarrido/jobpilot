import type { ApplicationStatus } from "@/types";

export function statusLabel(status: ApplicationStatus): string {
  const labels: Record<ApplicationStatus, string> = {
    wishlist: "Wishlist",
    applied: "Applied",
    phone_screen: "Phone Screen",
    interview: "Interview",
    offer: "Offer",
    rejected: "Rejected",
  };
  return labels[status];
}

export function statusColor(status: ApplicationStatus): string {
  const colors: Record<ApplicationStatus, string> = {
    wishlist: "#6366f1",
    applied: "#3b82f6",
    phone_screen: "#f59e0b",
    interview: "#8b5cf6",
    offer: "#10b981",
    rejected: "#ef4444",
  };
  return colors[status];
}

export function formatSalary(min: number | null, max: number | null): string {
  if (!min && !max) return "Not specified";
  if (min && max) return `€${min.toLocaleString()} – €${max.toLocaleString()}`;
  if (min) return `From €${min.toLocaleString()}`;
  return `Up to €${max!.toLocaleString()}`;
}

export function scoreColor(score: number): string {
  if (score >= 80) return "#10b981";
  if (score >= 60) return "#f59e0b";
  return "#ef4444";
}

export function scoreLabel(score: number): string {
  if (score >= 80) return "Strong match";
  if (score >= 60) return "Good match";
  if (score >= 40) return "Partial match";
  return "Weak match";
}
