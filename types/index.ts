export type ApplicationStatus =
  | "wishlist"
  | "applied"
  | "phone_screen"
  | "interview"
  | "offer"
  | "rejected";

export interface Application {
  id: string;
  user_id: string;
  company: string;
  position: string;
  location: string;
  status: ApplicationStatus;
  salary_min: number | null;
  salary_max: number | null;
  job_url: string | null;
  notes: string | null;
  job_description: string | null;
  ai_match_score: number | null;
  ai_analysis: string | null;
  applied_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AnalysisResult {
  score: number;
  strengths: string[];
  gaps: string[];
  keywords_matched: string[];
  keywords_missing: string[];
  recommendation: string;
  cover_letter_hint: string;
}

export interface KanbanColumn {
  id: ApplicationStatus;
  label: string;
  color: string;
  applications: Application[];
}
