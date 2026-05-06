import Groq from "groq-sdk";
import type { AnalysisResult } from "@/types";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const MODEL = "llama-3.3-70b-versatile";

export async function analyzeJobMatch(
  jobDescription: string,
  userProfile: string
): Promise<AnalysisResult> {
  const completion = await groq.chat.completions.create({
    model: MODEL,
    temperature: 0.3,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `You are a senior tech recruiter. Analyse the fit between a job description and a candidate profile.
Respond ONLY with valid JSON matching this exact schema (no markdown, no explanation):
{
  "score": <integer 0-100>,
  "strengths": [<up to 4 short strings>],
  "gaps": [<up to 4 short strings>],
  "keywords_matched": [<tech keywords found in both>],
  "keywords_missing": [<important keywords from job not in profile>],
  "recommendation": "<2-sentence actionable advice>",
  "cover_letter_hint": "<1 sentence hook for a cover letter>"
}`,
      },
      {
        role: "user",
        content: `JOB DESCRIPTION:\n${jobDescription}\n\nCANDIDATE PROFILE:\n${userProfile}`,
      },
    ],
  });

  const text = completion.choices[0]?.message?.content ?? "{}";
  return JSON.parse(text) as AnalysisResult;
}

export async function generateCoverLetter(
  jobDescription: string,
  userProfile: string,
  company: string,
  position: string
): Promise<string> {
  const completion = await groq.chat.completions.create({
    model: MODEL,
    temperature: 0.7,
    messages: [
      {
        role: "user",
        content: `Write a concise, compelling cover letter for this job application.

Company: ${company}
Position: ${position}

JOB DESCRIPTION:
${jobDescription}

CANDIDATE PROFILE:
${userProfile}

Write exactly 3 paragraphs: opening hook, relevant experience, closing CTA. Be specific, avoid clichés. Professional but human tone. Plain text only, no markdown.`,
      },
    ],
  });

  return completion.choices[0]?.message?.content ?? "";
}
