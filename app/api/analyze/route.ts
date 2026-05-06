import { NextRequest, NextResponse } from "next/server";
import { analyzeJobMatch } from "@/lib/claude";

export async function POST(req: NextRequest) {
  try {
    const { job_description, user_profile } = await req.json();

    if (!job_description || !user_profile) {
      return NextResponse.json(
        { error: "job_description and user_profile are required" },
        { status: 400 }
      );
    }

    const result = await analyzeJobMatch(job_description, user_profile);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyse. Check your ANTHROPIC_API_KEY." },
      { status: 500 }
    );
  }
}
