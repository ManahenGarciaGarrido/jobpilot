"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Kanban,
  FileText,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Zap,
  Github,
} from "lucide-react";

const features = [
  {
    icon: Kanban,
    title: "Kanban Board",
    description:
      "Visualise every application across Wishlist → Applied → Interview → Offer at a glance.",
    color: "#7c3aed",
  },
  {
    icon: BrainCircuit,
    title: "AI Match Score",
    description:
      "Paste a job description and Groq AI scores your fit 0-100, highlighting strengths and gaps.",
    color: "#3b82f6",
  },
  {
    icon: FileText,
    title: "Cover Letter Generator",
    description:
      "Generate a tailored, human-sounding cover letter in seconds using your profile and the job description.",
    color: "#10b981",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description:
      "Track your response rate, interview conversion and average time-to-offer across all applications.",
    color: "#f59e0b",
  },
];

const stats = [
  { value: "2×", label: "More interviews" },
  { value: "68%", label: "Faster applications" },
  { value: "AI", label: "Powered by Groq" },
];

const steps = [
  "Add a job you're interested in",
  "Paste the job description — AI scores your fit instantly",
  "Generate a tailored cover letter with one click",
  "Move cards as you progress through the pipeline",
];

export default function LandingPage() {
  return (
    <div
      style={{ backgroundColor: "#0a0a0f", minHeight: "100vh", color: "#e8e8f0" }}
    >
      {/* NAV */}
      <nav
        style={{
          borderBottom: "1px solid #1e1e2e",
          backdropFilter: "blur(12px)",
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "rgba(10,10,15,0.85)",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: "linear-gradient(135deg,#7c3aed,#3b82f6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Zap size={16} color="white" />
            </div>
            <span style={{ fontWeight: 700, fontSize: 18 }}>JobPilot</span>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                color: "#6b6b88",
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 14,
                textDecoration: "none",
                transition: "color 0.2s",
              }}
            >
              <Github size={16} />
              GitHub
            </a>
            <Link
              href="/login"
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                color: "#e8e8f0",
                fontSize: 14,
                textDecoration: "none",
                border: "1px solid #1e1e2e",
              }}
            >
              Sign in
            </Link>
            <Link
              href="/register"
              style={{
                padding: "8px 20px",
                borderRadius: 8,
                background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
                color: "white",
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Get started free
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        className="hero-grid"
        style={{ padding: "100px 24px 80px", textAlign: "center" }}
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(124,58,237,0.12)",
                border: "1px solid rgba(124,58,237,0.3)",
                borderRadius: 100,
                padding: "6px 16px",
                marginBottom: 24,
                fontSize: 13,
                color: "#a78bfa",
              }}
            >
              <BrainCircuit size={14} />
              Powered by Groq AI
            </div>

            <h1
              style={{
                fontSize: "clamp(40px, 6vw, 72px)",
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: 24,
                letterSpacing: "-1.5px",
              }}
            >
              Stop losing track of{" "}
              <span className="gradient-text">your job hunt</span>
            </h1>

            <p
              style={{
                fontSize: 20,
                color: "#8888a8",
                maxWidth: 560,
                margin: "0 auto 40px",
                lineHeight: 1.6,
              }}
            >
              Track every application, get AI-powered match scores, and
              generate tailored cover letters — all in one place.
            </p>

            <div
              style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}
            >
              <Link
                href="/register"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "14px 28px",
                  borderRadius: 10,
                  background: "linear-gradient(135deg,#7c3aed,#3b82f6)",
                  color: "white",
                  fontWeight: 700,
                  fontSize: 16,
                  textDecoration: "none",
                  boxShadow: "0 0 40px rgba(124,58,237,0.3)",
                }}
              >
                Start for free <ArrowRight size={18} />
              </Link>
              <Link
                href="/dashboard"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "14px 28px",
                  borderRadius: 10,
                  background: "transparent",
                  color: "#e8e8f0",
                  fontWeight: 600,
                  fontSize: 16,
                  textDecoration: "none",
                  border: "1px solid #1e1e2e",
                }}
              >
                View demo
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 48,
              marginTop: 72,
              flexWrap: "wrap",
            }}
          >
            {stats.map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 800,
                    background: "linear-gradient(135deg,#a78bfa,#60a5fa)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: 14, color: "#6b6b88", marginTop: 4 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* DASHBOARD MOCK */}
      <section style={{ padding: "0 24px 100px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              background: "#111118",
              border: "1px solid #1e1e2e",
              borderRadius: 16,
              overflow: "hidden",
              boxShadow: "0 0 80px rgba(124,58,237,0.12)",
            }}
          >
            {/* Window bar */}
            <div
              style={{
                background: "#0d0d15",
                padding: "14px 20px",
                borderBottom: "1px solid #1e1e2e",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              {["#ef4444","#f59e0b","#10b981"].map((c) => (
                <div key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c }} />
              ))}
              <div
                style={{
                  flex: 1,
                  background: "#1a1a25",
                  borderRadius: 6,
                  height: 24,
                  marginLeft: 12,
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 12,
                  fontSize: 12,
                  color: "#6b6b88",
                  maxWidth: 300,
                }}
              >
                jobpilot.vercel.app/dashboard
              </div>
            </div>

            {/* Kanban preview */}
            <div style={{ padding: 24 }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                  gap: 16,
                }}
              >
                {[
                  { label: "Wishlist", color: "#6366f1", items: ["Stripe", "Vercel"] },
                  { label: "Applied", color: "#3b82f6", items: ["Atlassian", "GitHub", "Linear"] },
                  { label: "Interview", color: "#8b5cf6", items: ["Cloudflare"] },
                  { label: "Offer", color: "#10b981", items: ["Supabase 🎉"] },
                  { label: "Rejected", color: "#ef4444", items: ["Meta"] },
                ].map((col) => (
                  <div key={col.label}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginBottom: 12,
                      }}
                    >
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          background: col.color,
                        }}
                      />
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#8888a8" }}>
                        {col.label}
                      </span>
                      <span
                        style={{
                          marginLeft: "auto",
                          fontSize: 11,
                          color: "#6b6b88",
                          background: "#1a1a25",
                          borderRadius: 4,
                          padding: "1px 6px",
                        }}
                      >
                        {col.items.length}
                      </span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {col.items.map((item) => (
                        <div
                          key={item}
                          style={{
                            background: "#1a1a25",
                            border: "1px solid #1e1e2e",
                            borderRadius: 8,
                            padding: "10px 12px",
                            fontSize: 13,
                            fontWeight: 500,
                            borderLeft: `3px solid ${col.color}`,
                          }}
                        >
                          {item}
                          <div style={{ fontSize: 11, color: "#6b6b88", marginTop: 4 }}>
                            Software Engineer
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: "80px 24px", backgroundColor: "#0d0d15" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <h2
              style={{ fontSize: 40, fontWeight: 800, marginBottom: 16, letterSpacing: "-1px" }}
            >
              Everything you need to{" "}
              <span className="gradient-text">land the job</span>
            </h2>
            <p style={{ color: "#6b6b88", fontSize: 18, maxWidth: 500, margin: "0 auto" }}>
              Built for developers and engineers who want to work smarter, not harder.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glow-card"
                style={{ padding: 28 }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    background: `${f.color}20`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 18,
                  }}
                >
                  <f.icon size={22} color={f.color} />
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10 }}>{f.title}</h3>
                <p style={{ color: "#8888a8", fontSize: 14, lineHeight: 1.6 }}>
                  {f.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
          <h2
            style={{ fontSize: 36, fontWeight: 800, marginBottom: 16, letterSpacing: "-1px" }}
          >
            Up and running in{" "}
            <span className="gradient-text">60 seconds</span>
          </h2>
          <p style={{ color: "#6b6b88", fontSize: 17, marginBottom: 48 }}>
            No complex setup. Just sign up and start tracking.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, textAlign: "left" }}>
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  background: "#111118",
                  border: "1px solid #1e1e2e",
                  borderRadius: 12,
                  padding: "16px 20px",
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: "linear-gradient(135deg,#7c3aed,#3b82f6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    fontWeight: 700,
                    color: "white",
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </div>
                <span style={{ fontSize: 15 }}>{step}</span>
                <CheckCircle2 size={16} color="#10b981" style={{ marginLeft: "auto", flexShrink: 0 }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "80px 24px",
          background: "linear-gradient(135deg, rgba(124,58,237,0.08), rgba(59,130,246,0.06))",
          borderTop: "1px solid #1e1e2e",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <h2 style={{ fontSize: 40, fontWeight: 800, marginBottom: 16, letterSpacing: "-1px" }}>
            Ready to land your{" "}
            <span className="gradient-text">dream job?</span>
          </h2>
          <p style={{ color: "#6b6b88", fontSize: 17, marginBottom: 36 }}>
            Free forever. No credit card required.
          </p>
          <Link
            href="/register"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "16px 36px",
              borderRadius: 12,
              background: "linear-gradient(135deg,#7c3aed,#3b82f6)",
              color: "white",
              fontWeight: 700,
              fontSize: 17,
              textDecoration: "none",
              boxShadow: "0 0 60px rgba(124,58,237,0.3)",
            }}
          >
            Get started — it&apos;s free <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: "1px solid #1e1e2e",
          padding: "28px 24px",
          textAlign: "center",
          color: "#6b6b88",
          fontSize: 13,
        }}
      >
        Built with Next.js · Supabase · Groq AI &nbsp;·&nbsp; Open source on GitHub
      </footer>
    </div>
  );
}
