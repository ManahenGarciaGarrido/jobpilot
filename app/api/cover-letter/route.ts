import { NextRequest, NextResponse } from "next/server";
import { generateCoverLetter } from "@/lib/claude";

export async function POST(req: NextRequest) {
  try {
    const { job_description, user_profile, company, position } = await req.json();

    if (!job_description || !user_profile || !company || !position) {
      return NextResponse.json(
        { error: "job_description, user_profile, company, and position are required" },
        { status: 400 }
      );
    }

    const cover_letter = await generateCoverLetter(
      job_description,
      user_profile,
      company,
      position
    );
    return NextResponse.json({ cover_letter });
  } catch (error) {
    console.error("Cover letter error:", error);
    return NextResponse.json(
      { error: "Failed to generate cover letter." },
      { status: 500 }
    );
  }
}
