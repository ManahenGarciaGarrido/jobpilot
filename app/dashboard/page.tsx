"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  BarChart3,
  Kanban,
  LogOut,
  Zap,
  TrendingUp,
  Target,
  Clock,
  Loader2,
} from "lucide-react";
import type { Application, ApplicationStatus } from "@/types";
import { statusLabel, statusColor } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import ApplicationModal from "@/components/ApplicationModal";
import AIAnalysisModal from "@/components/AIAnalysisModal";
import StatsPanel from "@/components/StatsPanel";

const COLUMNS: ApplicationStatus[] = [
  "wishlist",
  "applied",
  "phone_screen",
  "interview",
  "offer",
  "rejected",
];

export default function Dashboard() {
  const router = useRouter();
  const supabase = createClient();

  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"kanban" | "stats">("kanban");
  const [showAdd, setShowAdd] = useState(false);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<ApplicationStatus | null>(null);

  // ── Auth check ──────────────────────────────────────────────────────────────
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) router.replace("/login");
    });
  }, [router, supabase]);

  // ── Fetch applications ───────────────────────────────────────────────────────
  const fetchApps = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("applications")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setApps(data as Application[]);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchApps();
  }, [fetchApps]);

  // ── Realtime subscription ────────────────────────────────────────────────────
  useEffect(() => {
    const channel = supabase
      .channel("applications")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "applications" },
        () => fetchApps()
      )
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [supabase, fetchApps]);

  // ── Handlers ─────────────────────────────────────────────────────────────────
  const byStatus = (status: ApplicationStatus) =>
    apps.filter((a) => a.status === status);

  const handleDragStart = (id: string) => setDragging(id);

  const handleDragOver = (e: React.DragEvent, col: ApplicationStatus) => {
    e.preventDefault();
    setDragOver(col);
  };

  const handleDrop = async (col: ApplicationStatus) => {
    if (!dragging) return;
    // Optimistic update
    setApps((prev) =>
      prev.map((a) => (a.id === dragging ? { ...a, status: col } : a))
    );
    await supabase
      .from("applications")
      .update({ status: col, updated_at: new Date().toISOString() })
      .eq("id", dragging);
    setDragging(null);
    setDragOver(null);
  };

  const handleAdd = async (
    app: Omit<Application, "id" | "user_id" | "created_at" | "updated_at">
  ) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data, error } = await supabase
      .from("applications")
      .insert({ ...app, user_id: user.id })
      .select()
      .single();
    if (!error && data) {
      setApps((prev) => [data as Application, ...prev]);
    }
    setShowAdd(false);
  };

  const handleAnalysisComplete = async (
    id: string,
    score: number,
    analysis: string
  ) => {
    await supabase
      .from("applications")
      .update({ ai_match_score: score, ai_analysis: analysis })
      .eq("id", id);
    setApps((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, ai_match_score: score, ai_analysis: analysis } : a
      )
    );
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
  };

  // ── Derived stats ────────────────────────────────────────────────────────────
  const totalApplied = apps.filter((a) => a.status !== "wishlist").length;
  const interviews = apps.filter((a) =>
    ["interview", "offer"].includes(a.status)
  ).length;
  const offers = apps.filter((a) => a.status === "offer").length;

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div style={{ backgroundColor: "#0a0a0f", minHeight: "100vh", color: "#e8e8f0" }}>
      {/* Sidebar */}
      <div
        style={{
          position: "fixed",
          left: 0, top: 0, bottom: 0,
          width: 220,
          background: "#0d0d15",
          borderRight: "1px solid #1e1e2e",
          padding: "20px 16px",
          display: "flex",
          flexDirection: "column",
          zIndex: 40,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
          <div
            style={{
              width: 30, height: 30, borderRadius: 8,
              background: "linear-gradient(135deg,#7c3aed,#3b82f6)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <Zap size={15} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 16 }}>JobPilot</span>
        </div>

        <nav style={{ flex: 1 }}>
          {[
            { id: "kanban", label: "Board", icon: Kanban },
            { id: "stats",  label: "Analytics", icon: BarChart3 },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setView(id as "kanban" | "stats")}
              style={{
                width: "100%",
                display: "flex", alignItems: "center", gap: 10,
                padding: "10px 14px", borderRadius: 8,
                border: "none",
                background: view === id ? "rgba(124,58,237,0.15)" : "transparent",
                color: view === id ? "#a78bfa" : "#6b6b88",
                fontSize: 14, fontWeight: view === id ? 600 : 400,
                cursor: "pointer", marginBottom: 4, textAlign: "left",
              }}
            >
              <Icon size={16} />{label}
            </button>
          ))}
        </nav>

        {/* Quick stats */}
        <div
          style={{
            background: "#111118", border: "1px solid #1e1e2e",
            borderRadius: 10, padding: 14, marginBottom: 16,
          }}
        >
          {[
            { icon: TrendingUp, label: "Applied",    value: totalApplied, color: "#3b82f6" },
            { icon: Target,     label: "Interviews", value: interviews,   color: "#8b5cf6" },
            { icon: Clock,      label: "Offers",     value: offers,       color: "#10b981" },
          ].map(({ icon: Icon, label, value, color }) => (
            <div
              key={label}
              style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between", marginBottom: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Icon size={13} color={color} />
                <span style={{ fontSize: 12, color: "#6b6b88" }}>{label}</span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 700, color }}>{value}</span>
            </div>
          ))}
        </div>

        <button
          onClick={handleSignOut}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "10px 14px", borderRadius: 8,
            border: "none", background: "transparent",
            color: "#6b6b88", fontSize: 13, cursor: "pointer",
          }}
        >
          <LogOut size={14} /> Sign out
        </button>
      </div>

      {/* Main */}
      <div style={{ marginLeft: 220, padding: 28 }}>
        <div
          style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between", marginBottom: 28,
          }}
        >
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>
              {view === "kanban" ? "Applications Board" : "Analytics"}
            </h1>
            <p style={{ color: "#6b6b88", fontSize: 14 }}>
              {loading ? "Loading…" : `${apps.length} application${apps.length !== 1 ? "s" : ""} tracked`}
            </p>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "10px 20px", borderRadius: 8, border: "none",
              background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
              color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer",
            }}
          >
            <Plus size={16} /> Add application
          </button>
        </div>

        {/* Loading state */}
        {loading && (
          <div style={{ textAlign: "center", padding: 80, color: "#6b6b88" }}>
            <Loader2
              size={32}
              style={{ margin: "0 auto 12px", animation: "spin 1s linear infinite" }}
            />
            <p>Loading your applications…</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && apps.length === 0 && view === "kanban" && (
          <div
            style={{
              textAlign: "center", padding: 80,
              border: "2px dashed #1e1e2e", borderRadius: 16,
              color: "#6b6b88",
            }}
          >
            <Kanban size={40} style={{ margin: "0 auto 16px", opacity: 0.3 }} />
            <p style={{ fontSize: 18, fontWeight: 600, marginBottom: 8, color: "#e8e8f0" }}>
              No applications yet
            </p>
            <p style={{ marginBottom: 24 }}>
              Add your first job application to get started
            </p>
            <button
              onClick={() => setShowAdd(true)}
              style={{
                padding: "10px 24px", borderRadius: 8, border: "none",
                background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
                color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer",
              }}
            >
              <Plus size={14} style={{ display: "inline", marginRight: 6 }} />
              Add application
            </button>
          </div>
        )}

        {/* Kanban board */}
        {!loading && view === "kanban" && apps.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${COLUMNS.length}, minmax(180px, 1fr))`,
              gap: 16, overflowX: "auto", paddingBottom: 16,
            }}
          >
            {COLUMNS.map((col) => {
              const colApps = byStatus(col);
              const color = statusColor(col);
              return (
                <div
                  key={col}
                  onDragOver={(e) => handleDragOver(e, col)}
                  onDrop={() => handleDrop(col)}
                  style={{
                    minHeight: 200, padding: 12, borderRadius: 10,
                    background: dragOver === col
                      ? "rgba(124,58,237,0.06)"
                      : "transparent",
                    transition: "background 0.15s",
                  }}
                >
                  {/* Column header */}
                  <div
                    style={{
                      display: "flex", alignItems: "center",
                      justifyContent: "space-between", marginBottom: 14,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div
                        style={{
                          width: 8, height: 8, borderRadius: "50%",
                          background: color,
                        }}
                      />
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#8888a8" }}>
                        {statusLabel(col).toUpperCase()}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: 11, color: "#6b6b88",
                        background: "#1a1a25", borderRadius: 4,
                        padding: "1px 7px",
                      }}
                    >
                      {colApps.length}
                    </span>
                  </div>

                  {/* Cards */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {colApps.map((app) => (
                      <div
                        key={app.id}
                        draggable
                        onDragStart={() => handleDragStart(app.id)}
                        onClick={() => setSelectedApp(app)}
                        style={{
                          background: "#111118",
                          border: "1px solid #1e1e2e",
                          borderLeft: `3px solid ${color}`,
                          borderRadius: 8,
                          padding: "12px 14px",
                          cursor: "grab",
                          transition: "box-shadow 0.15s",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLDivElement).style.boxShadow =
                            "0 4px 16px rgba(0,0,0,0.3)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                        }}
                      >
                        <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>
                          {app.company}
                        </div>
                        <div style={{ fontSize: 12, color: "#6b6b88", marginBottom: 8 }}>
                          {app.position}
                        </div>
                        {app.location && (
                          <div style={{ fontSize: 11, color: "#555570", marginBottom: 6 }}>
                            {app.location}
                          </div>
                        )}
                        {app.ai_match_score !== null && (
                          <div
                            style={{
                              display: "inline-flex", alignItems: "center", gap: 4,
                              background: `${
                                app.ai_match_score >= 80
                                  ? "#10b981"
                                  : app.ai_match_score >= 60
                                  ? "#f59e0b"
                                  : "#ef4444"
                              }18`,
                              borderRadius: 6, padding: "2px 8px",
                              fontSize: 11, fontWeight: 700,
                              color:
                                app.ai_match_score >= 80
                                  ? "#10b981"
                                  : app.ai_match_score >= 60
                                  ? "#f59e0b"
                                  : "#ef4444",
                            }}
                          >
                            <Zap size={10} />
                            {app.ai_match_score}% match
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Analytics */}
        {!loading && view === "stats" && (
          <StatsPanel applications={apps} />
        )}
      </div>

      {showAdd && (
        <ApplicationModal onClose={() => setShowAdd(false)} onSave={handleAdd} />
      )}
      {selectedApp && (
        <AIAnalysisModal
          application={selectedApp}
          onClose={() => setSelectedApp(null)}
          onAnalysisComplete={handleAnalysisComplete}
        />
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
