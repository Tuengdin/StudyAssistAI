import { NextResponse } from "next/server";

const MODE_INSTRUCTIONS = {
  hint: "Give helpful hints first. Avoid revealing the final answer immediately unless it is needed for understanding.",
  step: "Explain the solution step by step. Include a clear example answer.",
  check: "Check the student's work if they included an answer. Point out what is correct, what needs fixing, and how to improve it."
};

export async function POST(request) {
  try {
    const { question, mode } = await request.json();
    const cleanQuestion = typeof question === "string" ? question.trim() : "";
    const cleanMode = MODE_INSTRUCTIONS[mode] ? mode : "step";

    if (!cleanQuestion) {
      return NextResponse.json(
        { error: "กรุณาใส่โจทย์การบ้านก่อน" },
        { status: 400 }
      );
    }

    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: "ยังไม่ได้ตั้งค่า OPENROUTER_API_KEY" },
        { status: 500 }
      );
    }

    const prompt = `You are a helpful tutor. Help the student understand the homework problem.
Do not only give the final answer. Explain the reasoning step by step.
Use simple language suitable for the selected grade level.

Mode: ${cleanMode}
Mode instruction: ${MODE_INSTRUCTIONS[cleanMode]}
Problem: ${cleanQuestion}

Reply in Thai. Format the response with these exact sections:
คำอธิบาย:
วิธีทำ:
คำตอบสุดท้าย:
สิ่งที่ควรจำ:`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        "X-Title": "StudyAssist AI"
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.35
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data?.error?.message || "OpenRouter request failed" },
        { status: response.status }
      );
    }

    const answer = data?.choices?.[0]?.message?.content?.trim();

    if (!answer) {
      return NextResponse.json(
        { error: "AI ไม่ได้ส่งคำตอบกลับมา" },
        { status: 502 }
      );
    }

    return NextResponse.json({ answer });
  } catch {
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง" },
      { status: 500 }
    );
  }
}
