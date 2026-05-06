"use client";
import { useState } from "react";
import { X } from "lucide-react";
import type { Application, ApplicationStatus } from "@/types";

interface Props {
  onClose: () => void;
  onSave: (app: Omit<Application, "id" | "user_id" | "created_at" | "updated_at">) => void;
  initial?: Partial<Application>;
}

export default function ApplicationModal({ onClose, onSave, initial }: Props) {
  const [form, setForm] = useState({
    company: initial?.company ?? "",
    position: initial?.position ?? "",
    location: initial?.location ?? "",
    status: (initial?.status ?? "wishlist") as ApplicationStatus,
    salary_min: initial?.salary_min?.toString() ?? "",
    salary_max: initial?.salary_max?.toString() ?? "",
    job_url: initial?.job_url ?? "",
    notes: initial?.notes ?? "",
    job_description: initial?.job_description ?? "",
    ai_match_score: initial?.ai_match_score ?? null,
    ai_analysis: initial?.ai_analysis ?? null,
    applied_at: initial?.applied_at ?? null,
  });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...form,
      salary_min: form.salary_min ? Number(form.salary_min) : null,
      salary_max: form.salary_max ? Number(form.salary_max) : null,
      job_url: form.job_url || null,
      notes: form.notes || null,
      job_description: form.job_description || null,
    });
  };

  const field = (label: string, key: string, type = "text", placeholder = "") => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: "#8888a8", display: "block", marginBottom: 6 }}>
        {label}
      </label>
      <input
        type={type}
        value={(form as Record<string, unknown>)[key] as string}
        onChange={(e) => set(key, e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%",
          background: "#1a1a25",
          border: "1px solid #2e2e42",
          borderRadius: 8,
          padding: "10px 12px",
          color: "#e8e8f0",
          fontSize: 14,
          outline: "none",
        }}
      />
    </div>
  );

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
        padding: 24,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: "#111118",
          border: "1px solid #1e1e2e",
          borderRadius: 16,
          width: "100%",
          maxWidth: 500,
          maxHeight: "90vh",
          overflowY: "auto",
          padding: 28,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700 }}>Add Application</h2>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", color: "#6b6b88", cursor: "pointer" }}
          >
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ gridColumn: "span 2" }}>
              {field("Company *", "company", "text", "e.g. Stripe")}
            </div>
            <div style={{ gridColumn: "span 2" }}>
              {field("Position *", "position", "text", "e.g. Software Engineer")}
            </div>
            {field("Location", "location", "text", "Remote / Madrid")}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#8888a8", display: "block", marginBottom: 6 }}>
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) => set("status", e.target.value)}
                style={{
                  width: "100%",
                  background: "#1a1a25",
                  border: "1px solid #2e2e42",
                  borderRadius: 8,
                  padding: "10px 12px",
                  color: "#e8e8f0",
                  fontSize: 14,
                  outline: "none",
                }}
              >
                {(["wishlist","applied","phone_screen","interview","offer","rejected"] as ApplicationStatus[]).map((s) => (
                  <option key={s} value={s} style={{ background: "#111118" }}>
                    {s.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
            {field("Min Salary (€)", "salary_min", "number", "50000")}
            {field("Max Salary (€)", "salary_max", "number", "70000")}
            <div style={{ gridColumn: "span 2" }}>
              {field("Job URL", "job_url", "url", "https://...")}
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "#8888a8", display: "block", marginBottom: 6 }}>
              Job Description (for AI analysis)
            </label>
            <textarea
              value={form.job_description}
              onChange={(e) => set("job_description", e.target.value)}
              placeholder="Paste the full job description here..."
              rows={4}
              style={{
                width: "100%",
                background: "#1a1a25",
                border: "1px solid #2e2e42",
                borderRadius: 8,
                padding: "10px 12px",
                color: "#e8e8f0",
                fontSize: 14,
                outline: "none",
                resize: "vertical",
              }}
            />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "#8888a8", display: "block", marginBottom: 6 }}>
              Notes
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => set("notes", e.target.value)}
              rows={2}
              style={{
                width: "100%",
                background: "#1a1a25",
                border: "1px solid #2e2e42",
                borderRadius: 8,
                padding: "10px 12px",
                color: "#e8e8f0",
                fontSize: 14,
                outline: "none",
                resize: "vertical",
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: 8,
              border: "none",
              background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
              color: "white",
              fontSize: 15,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Add Application
          </button>
        </form>
      </div>
    </div>
  );
}
