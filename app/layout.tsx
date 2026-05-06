import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JobPilot — AI-Powered Job Tracker",
  description:
    "Track your applications, get AI match scores and auto-generate cover letters. Land your next role faster.",
  openGraph: {
    title: "JobPilot",
    description: "AI-Powered Job Application Tracker",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
