import { NextRequest, NextResponse } from "next/server";
import { EMAIL_RE, forwardToWebhook, notify } from "@/lib/mail";

export async function POST(request: NextRequest) {
  try {
    const { name, email, company, industry, phone, score, maxScore, level, breakdown } = await request.json();

    if (!name || !email || !company) {
      return NextResponse.json({ error: "Name, email, and company are required" }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    const breakdownText = Array.isArray(breakdown)
      ? breakdown.map((b: { dimension: string; score: number }) => `${b.dimension}: ${b.score}/5`).join("\n")
      : "";

    const fields = {
      Name: name, Email: email, Company: company, Industry: industry, Phone: phone,
      Score: `${score}/${maxScore}`, Level: level, Breakdown: breakdownText,
    };
    await Promise.all([
      notify(`AI Maturity Assessment: ${company} (${level})`, fields, email),
      forwardToWebhook({ type: "assessment", ...fields, breakdown }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Assessment submission error:", error);
    return NextResponse.json({ error: "Failed to process submission" }, { status: 500 });
  }
}
