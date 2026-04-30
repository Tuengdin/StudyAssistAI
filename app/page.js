"use client";

import { useEffect, useMemo, useState } from "react";

const MODES = [
  {
    id: "hint",
    label: "Hint",
    description: "ให้ใบ้ก่อน เพื่อฝึกคิดเอง"
  },
  {
    id: "step",
    label: "Step-by-step",
    description: "อธิบายวิธีคิดเป็นขั้นตอน"
  },
  {
    id: "check",
    label: "Check my answer",
    description: "ตรวจคำตอบที่ลองทำมาแล้ว"
  }
];

const QUICK_ACTIONS = [
  "Explain easier",
  "Give me another example",
  "Create practice question"
];

export default function Home() {
  const [question, setQuestion] = useState("");
  const [mode, setMode] = useState("step");
  const [answer, setAnswer] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedMode = useMemo(
    () => MODES.find((item) => item.id === mode) || MODES[1],
    [mode]
  );

  useEffect(() => {
    const saved = window.localStorage.getItem("studyassist-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("studyassist-history", JSON.stringify(history));
  }, [history]);

  async function askAI(nextQuestion = question, nextMode = mode) {
    const cleanQuestion = nextQuestion.trim();

    if (!cleanQuestion) {
      setError("กรุณาใส่โจทย์การบ้านก่อน");
      return;
    }

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question: cleanQuestion,
          mode: nextMode
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "เกิดข้อผิดพลาด");
      }

      setAnswer(data.answer);
      setHistory((items) => [
        {
          id: Date.now(),
          question: cleanQuestion,
          mode: nextMode,
          answer: data.answer
        },
        ...items.filter((item) => item.question !== cleanQuestion).slice(0, 4)
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function runQuickAction(action) {
    const source = answer || question;
    const prompt = `${action}\n\nโจทย์หรือคำตอบเดิม:\n${source}`;
    setQuestion(prompt);
    askAI(prompt, "step");
  }

  function loadHistory(item) {
    setQuestion(item.question);
    setMode(item.mode);
    setAnswer(item.answer);
    setError("");
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-5 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-coral">
              StudyAssist AI
            </p>
            <h1 className="text-3xl font-bold text-ink sm:text-4xl">
              Homework Helper AI
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ink/70">
              ใส่โจทย์การบ้าน แล้วให้ AI ช่วยอธิบายวิธีคิดแบบเข้าใจง่าย พร้อมสรุปสิ่งที่ควรจำ
            </p>
          </div>
          <div className="rounded-lg border border-ink/10 bg-white/70 px-4 py-3 text-sm text-ink/70 shadow-sm">
            ใช้ OpenRouter API ผ่าน Vercel Serverless Function
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="rounded-lg border border-ink/10 bg-white/82 p-4 shadow-soft backdrop-blur sm:p-6">
            <div className="mb-5 flex flex-col gap-3">
              <label htmlFor="question" className="text-sm font-bold text-ink">
                โจทย์การบ้าน
              </label>
              <textarea
                id="question"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="วางโจทย์การบ้านของคุณที่นี่..."
                className="min-h-44 w-full resize-y rounded-lg border border-ink/15 bg-paper px-4 py-3 text-base leading-7 outline-none transition focus:border-sage focus:ring-4 focus:ring-sage/15"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {MODES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMode(item.id)}
                  className={`rounded-lg border p-4 text-left transition ${
                    mode === item.id
                      ? "border-sage bg-sage text-white shadow-md"
                      : "border-ink/10 bg-white text-ink hover:border-sage/60"
                  }`}
                >
                  <span className="block text-sm font-bold">{item.label}</span>
                  <span
                    className={`mt-2 block text-xs leading-5 ${
                      mode === item.id ? "text-white/85" : "text-ink/60"
                    }`}
                  >
                    {item.description}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => askAI()}
                disabled={loading}
                className="inline-flex h-12 items-center justify-center rounded-lg bg-coral px-6 text-sm font-bold text-white transition hover:bg-[#c35d4b] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "กำลังถาม AI..." : "Ask AI"}
              </button>
              <p className="text-sm text-ink/60">
                โหมดปัจจุบัน: <span className="font-semibold text-ink">{selectedMode.label}</span>
              </p>
            </div>

            {error ? (
              <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            ) : null}
          </div>

          <aside className="rounded-lg border border-ink/10 bg-white/72 p-4 shadow-sm backdrop-blur sm:p-5">
            <h2 className="text-base font-bold text-ink">ประวัติคำถามล่าสุด</h2>
            <div className="mt-4 flex flex-col gap-3">
              {history.length ? (
                history.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => loadHistory(item)}
                    className="rounded-lg border border-ink/10 bg-paper p-3 text-left text-sm leading-6 text-ink/75 transition hover:border-sage/70 hover:bg-white"
                  >
                    {item.question.slice(0, 92)}
                    {item.question.length > 92 ? "..." : ""}
                  </button>
                ))
              ) : (
                <p className="rounded-lg border border-dashed border-ink/15 p-4 text-sm leading-6 text-ink/55">
                  เมื่อถาม AI แล้ว คำถามล่าสุดจะแสดงที่นี่
                </p>
              )}
            </div>
          </aside>
        </section>

        <section className="rounded-lg border border-ink/10 bg-white/82 p-4 shadow-soft backdrop-blur sm:p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-4 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold text-ink">Result area</h2>
              <p className="mt-1 text-sm text-ink/60">
                คำอธิบาย วิธีทำ คำตอบสุดท้าย และสรุปแนวคิดจะแสดงด้านล่าง
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {QUICK_ACTIONS.map((action) => (
                <button
                  key={action}
                  type="button"
                  onClick={() => runQuickAction(action)}
                  disabled={loading || (!answer && !question)}
                  className="rounded-lg border border-ink/10 bg-paper px-3 py-2 text-xs font-bold text-ink transition hover:border-coral/60 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 min-h-72 rounded-lg bg-paper p-4 sm:p-5">
            {loading ? (
              <div className="flex min-h-56 items-center justify-center text-sm font-semibold text-ink/60">
                AI กำลังช่วยอธิบายโจทย์...
              </div>
            ) : answer ? (
              <div className="whitespace-pre-wrap text-base leading-8 text-ink">
                {answer}
              </div>
            ) : (
              <div className="grid min-h-56 place-items-center text-center">
                <div>
                  <p className="text-lg font-bold text-ink">ยังไม่มีคำตอบ</p>
                  <p className="mt-2 max-w-md text-sm leading-6 text-ink/60">
                    ใส่โจทย์ เลือกโหมด แล้วกด Ask AI เพื่อเริ่มให้ผู้ช่วยอธิบายการบ้าน
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
