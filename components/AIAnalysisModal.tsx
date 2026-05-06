"use client";
import { useState } from "react";
import { X, BrainCircuit, CheckCircle2, AlertCircle, FileText, Loader2 } from "lucide-react";
import type { Application, AnalysisResult } from "@/types";
import { scoreColor, scoreLabel } from "@/lib/utils";

interface Props {
  application: Application;
  onClose: () => void;
  onAnalysisComplete: (id: string, score: number, analysis: string) => void;
}

function parseStoredAnalysis(raw: string | null): AnalysisResult | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AnalysisResult;
  } catch {
    return null;
  }
}

export default function AIAnalysisModal({ application, onClose, onAnalysisComplete }: Props) {
  const stored = parseStoredAnalysis(application.ai_analysis);

  const [profile, setProfile] = useState("");
  // Si ya hay análisis guardado, lo mostramos directamente
  const [result, setResult] = useState<AnalysisResult | null>(stored);
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingCL, setLoadingCL] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"analysis" | "cover">("analysis");

  const analyze = async () => {
    if (!application.job_description) {
      setError("No job description found. Edit the application and add one.");
      return;
    }
    if (!profile.trim()) {
      setError("Please enter your profile summary.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          job_description: application.job_description,
          user_profile: profile,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
      onAnalysisComplete(application.id, data.score, JSON.stringify(data));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  const generateCL = async () => {
    setLoadingCL(true);
    try {
      const res = await fetch("/api/cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          job_description: application.job_description,
          user_profile: profile,
          company: application.company,
          position: application.position,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setCoverLetter(data.cover_letter);
      setTab("cover");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setLoadingCL(false);
    }
  };

  const scoreVal = result?.score ?? application.ai_match_score ?? 0;
  const circumference = 251;
  const offset = circumference - (circumference * scoreVal) / 100;

  return (
    <div
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.75)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 100, padding: 24,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: "#111118", border: "1px solid #1e1e2e",
          borderRadius: 16, width: "100%", maxWidth: 620,
          maxHeight: "90vh", overflowY: "auto", padding: 28,
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>
              {application.company} · {application.position}
            </h2>
            <p style={{ fontSize: 13, color: "#6b6b88" }}>AI Analysis powered by Groq</p>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#6b6b88", cursor: "pointer" }}>
            <X size={20} />
          </button>
        </div>

        {/* Si ya hay análisis, lo mostramos directamente */}
        {result ? (
          <>
            {/* Tabs */}
            <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "#0d0d15", borderRadius: 8, padding: 4 }}>
              {[{ id: "analysis", label: "Analysis" }, { id: "cover", label: "Cover Letter" }].map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => setTab(id as "analysis" | "cover")}
                  style={{
                    flex: 1, padding: "8px", borderRadius: 6, border: "none",
                    background: tab === id ? "#1a1a25" : "transparent",
                    color: tab === id ? "#e8e8f0" : "#6b6b88",
                    fontSize: 14, fontWeight: tab === id ? 600 : 400, cursor: "pointer",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === "analysis" && (
              <>
                {/* Score ring */}
                <div style={{ textAlign: "center", marginBottom: 24 }}>
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1e1e2e" strokeWidth="8" />
                    <circle
                      cx="50" cy="50" r="40" fill="none"
                      stroke={scoreColor(scoreVal)} strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      transform="rotate(-90 50 50)"
                      style={{ transition: "stroke-dashoffset 1s ease" }}
                    />
                    <text x="50" y="50" textAnchor="middle" dominantBaseline="central"
                      fill={scoreColor(scoreVal)} fontSize="20" fontWeight="800">
                      {scoreVal}
                    </text>
                  </svg>
                  <div style={{ fontWeight: 700, fontSize: 16, color: scoreColor(scoreVal) }}>
                    {scoreLabel(scoreVal)}
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
                  <div style={{ background: "#0d2818", border: "1px solid #1a4030", borderRadius: 10, padding: 14 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#10b981", marginBottom: 8, display: "flex", gap: 6, alignItems: "center" }}>
                      <CheckCircle2 size={12} /> Strengths
                    </div>
                    {result.strengths.map((s, i) => (
                      <p key={i} style={{ fontSize: 12, color: "#a8f0d0", marginBottom: 4, lineHeight: 1.4 }}>• {s}</p>
                    ))}
                  </div>
                  <div style={{ background: "#1f1008", border: "1px solid #3d2010", borderRadius: 10, padding: 14 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#f59e0b", marginBottom: 8, display: "flex", gap: 6, alignItems: "center" }}>
                      <AlertCircle size={12} /> Gaps
                    </div>
                    {result.gaps.map((g, i) => (
                      <p key={i} style={{ fontSize: 12, color: "#fcd38a", marginBottom: 4, lineHeight: 1.4 }}>• {g}</p>
                    ))}
                  </div>
                </div>

                <div style={{ background: "#1a1a25", borderRadius: 10, padding: 14, marginBottom: 16 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "#8888a8", marginBottom: 8 }}>Recommendation</p>
                  <p style={{ fontSize: 13, color: "#c8c8e0", lineHeight: 1.6 }}>{result.recommendation}</p>
                </div>

                {/* Botón para re-analizar */}
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <button
                    onClick={generateCL}
                    disabled={loadingCL}
                    style={{
                      flex: 1, padding: "11px", borderRadius: 8,
                      border: "1px solid #2e2e42", background: "transparent",
                      color: "#a78bfa", fontSize: 14, fontWeight: 600,
                      cursor: loadingCL ? "not-allowed" : "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    }}
                  >
                    {loadingCL ? <Loader2 size={14} /> : <FileText size={14} />}
                    Generate Cover Letter
                  </button>
                  <button
                    onClick={() => setResult(null)}
                    style={{
                      padding: "11px 16px", borderRadius: 8,
                      border: "1px solid #2e2e42", background: "transparent",
                      color: "#6b6b88", fontSize: 13, cursor: "pointer",
                    }}
                  >
                    Re-analyse
                  </button>
                </div>
              </>
            )}

            {tab === "cover" && (
              <div>
                {coverLetter ? (
                  <>
                    <pre style={{
                      background: "#1a1a25", border: "1px solid #2e2e42", borderRadius: 10,
                      padding: 16, fontSize: 13, lineHeight: 1.7, color: "#c8c8e0",
                      whiteSpace: "pre-wrap", marginBottom: 14,
                    }}>
                      {coverLetter}
                    </pre>
                    <button
                      onClick={() => navigator.clipboard.writeText(coverLetter)}
                      style={{
                        padding: "10px 20px", borderRadius: 8, border: "1px solid #2e2e42",
                        background: "transparent", color: "#e8e8f0", fontSize: 13, cursor: "pointer",
                      }}
                    >
                      Copy to clipboard
                    </button>
                  </>
                ) : (
                  <div style={{ textAlign: "center", padding: 40, color: "#6b6b88" }}>
                    <FileText size={32} style={{ margin: "0 auto 12px", opacity: 0.4 }} />
                    <p style={{ marginBottom: 16 }}>Go to Analysis tab and click Generate Cover Letter</p>
                    <button
                      onClick={() => { setTab("analysis"); }}
                      style={{
                        padding: "10px 20px", borderRadius: 8, border: "none",
                        background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
                        color: "white", fontSize: 13, cursor: "pointer",
                      }}
                    >
                      Go to Analysis
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          /* Sin análisis previo → formulario */
          <>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#8888a8", display: "block", marginBottom: 8 }}>
                Your profile summary
              </label>
              <textarea
                value={profile}
                onChange={(e) => setProfile(e.target.value)}
                rows={5}
                placeholder="Estudiante de Ingeniería Informática. Skills: React, TypeScript, Node.js, Python, FastAPI, PostgreSQL, Docker, GitHub Actions CI/CD..."
                style={{
                  width: "100%", background: "#1a1a25", border: "1px solid #2e2e42",
                  borderRadius: 8, padding: "12px", color: "#e8e8f0",
                  fontSize: 13, outline: "none", resize: "vertical", lineHeight: 1.6,
                }}
              />
            </div>
            {error && <p style={{ color: "#ef4444", fontSize: 13, marginBottom: 12 }}>{error}</p>}
            <button
              onClick={analyze}
              disabled={loading}
              style={{
                width: "100%", padding: "12px", borderRadius: 8, border: "none",
                background: loading ? "#2e2e42" : "linear-gradient(135deg,#7c3aed,#3b82f6)",
                color: "white", fontSize: 15, fontWeight: 600,
                cursor: loading ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}
            >
              {loading
                ? <><Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> Analysing…</>
                : <><BrainCircuit size={16} /> Analyse with Groq AI</>
              }
            </button>
          </>
        )}
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
