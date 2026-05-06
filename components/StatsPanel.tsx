"use client";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import type { Application } from "@/types";
import { statusLabel, statusColor } from "@/lib/utils";

interface Props {
  applications: Application[];
}

export default function StatsPanel({ applications }: Props) {
  const applied = applications.filter((a) => a.status !== "wishlist");
  const interviews = applications.filter((a) =>
    ["interview", "offer"].includes(a.status)
  );
  const offers = applications.filter((a) => a.status === "offer");
  const avgScore =
    applications
      .filter((a) => a.ai_match_score !== null)
      .reduce((acc, a) => acc + (a.ai_match_score ?? 0), 0) /
    (applications.filter((a) => a.ai_match_score !== null).length || 1);

  const pieData = (["applied", "phone_screen", "interview", "offer", "rejected"] as const).map(
    (s) => ({
      name: statusLabel(s),
      value: applications.filter((a) => a.status === s).length,
      color: statusColor(s),
    })
  ).filter((d) => d.value > 0);

  const barData = (["applied", "phone_screen", "interview", "offer", "rejected"] as const).map(
    (s) => ({
      name: statusLabel(s).split(" ")[0],
      count: applications.filter((a) => a.status === s).length,
      fill: statusColor(s),
    })
  );

  const summaryCards = [
    { label: "Total Applied", value: applied.length, color: "#3b82f6" },
    { label: "Interviews", value: interviews.length, color: "#8b5cf6" },
    { label: "Offers", value: offers.length, color: "#10b981" },
    {
      label: "Response Rate",
      value: applied.length > 0 ? `${Math.round((interviews.length / applied.length) * 100)}%` : "—",
      color: "#f59e0b",
    },
    {
      label: "Avg AI Score",
      value: isNaN(avgScore) ? "—" : `${Math.round(avgScore)}`,
      color: "#a78bfa",
    },
  ];

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 16,
          marginBottom: 32,
        }}
      >
        {summaryCards.map((c) => (
          <div
            key={c.label}
            style={{
              background: "#111118",
              border: "1px solid #1e1e2e",
              borderRadius: 12,
              padding: "20px",
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 800, color: c.color, marginBottom: 4 }}>
              {c.value}
            </div>
            <div style={{ fontSize: 13, color: "#6b6b88" }}>{c.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div
          style={{
            background: "#111118",
            border: "1px solid #1e1e2e",
            borderRadius: 12,
            padding: 20,
          }}
        >
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: "#8888a8" }}>
            Applications by Status
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} barCategoryGap="30%">
              <XAxis dataKey="name" tick={{ fill: "#6b6b88", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b6b88", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip
                contentStyle={{ background: "#1a1a25", border: "1px solid #2e2e42", borderRadius: 8, fontSize: 13, color: "#e8e8f0" }}
                labelStyle={{ color: "#e8e8f0" }}
                itemStyle={{ color: "#e8e8f0" }}
                cursor={{ fill: "rgba(124,58,237,0.08)" }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {barData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div
          style={{
            background: "#111118",
            border: "1px solid #1e1e2e",
            borderRadius: 12,
            padding: 20,
          }}
        >
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: "#8888a8" }}>
            Pipeline Distribution
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
                paddingAngle={3}
              >
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Legend
                formatter={(value) => (
                  <span style={{ fontSize: 12, color: "#8888a8" }}>{value}</span>
                )}
              />
              <Tooltip
                contentStyle={{ background: "#1a1a25", border: "1px solid #2e2e42", borderRadius: 8, fontSize: 13, color: "#e8e8f0" }}
                labelStyle={{ color: "#e8e8f0" }}
                itemStyle={{ color: "#e8e8f0" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
