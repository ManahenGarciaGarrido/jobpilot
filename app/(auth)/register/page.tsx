"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Zap, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/dashboard` },
    });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0f",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 400,
          background: "#111118",
          border: "1px solid #1e1e2e",
          borderRadius: 16,
          padding: 36,
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "linear-gradient(135deg,#7c3aed,#3b82f6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
            }}
          >
            <Zap size={22} color="white" />
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6, color: "#e8e8f0" }}>
            Create your account
          </h1>
          <p style={{ color: "#6b6b88", fontSize: 14 }}>Free forever · No credit card needed</p>
        </div>

        <form onSubmit={handleRegister}>
          {[
            { label: "Email", key: "email", type: "email", val: email, set: setEmail },
            { label: "Password", key: "password", type: "password", val: password, set: setPassword },
          ].map(({ label, key, type, val, set }) => (
            <div key={key} style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "#8888a8", display: "block", marginBottom: 6 }}>
                {label}
              </label>
              <input
                type={type}
                value={val}
                onChange={(e) => set(e.target.value)}
                required
                minLength={key === "password" ? 8 : undefined}
                style={{
                  width: "100%",
                  background: "#1a1a25",
                  border: "1px solid #2e2e42",
                  borderRadius: 8,
                  padding: "11px 14px",
                  color: "#e8e8f0",
                  fontSize: 14,
                  outline: "none",
                }}
              />
            </div>
          ))}

          {error && (
            <p style={{ color: "#ef4444", fontSize: 13, marginBottom: 12 }}>{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: 8,
              border: "none",
              background: loading ? "#2e2e42" : "linear-gradient(135deg,#7c3aed,#3b82f6)",
              color: "white",
              fontSize: 15,
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              marginBottom: 16,
            }}
          >
            {loading && <Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} />}
            Get started free
          </button>

          <p style={{ textAlign: "center", fontSize: 13, color: "#6b6b88" }}>
            Already have an account?{" "}
            <Link href="/login" style={{ color: "#a78bfa", textDecoration: "none" }}>
              Sign in
            </Link>
          </p>
        </form>
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
