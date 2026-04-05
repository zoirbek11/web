"use client";
import React, { useState, useEffect } from "react";

// Tiplarni belgilaymiz (TypeScript uchun)
interface Question {
  qText: string;
  ans: number;
  options: number[];
}

export default function MathMarathon() {
  const [step, setStep] = useState<"lang" | "level" | "game" | "result">("lang");
  const [lang, setLang] = useState<"UZ" | "RU" | "EN">("UZ");
  const [level, setLevel] = useState<string>("");
  const [score, setScore] = useState<number>(0);
  const [questionNum, setQuestionNum] = useState<number>(0);
  const [currentQ, setCurrentQ] = useState<Question | null>(null);

  // Savol generatsiyasi
  const generateQuestion = (lvl: string): Question => {
    let a: number, b: number, op: string, ans: number;
    
    if (lvl === "Oson") {
      a = Math.floor(Math.random() * 50) + 1;
      b = Math.floor(Math.random() * 50) + 1;
      op = Math.random() > 0.5 ? "+" : "-";
      ans = op === "+" ? a + b : a - b;
    } else if (lvl === "O'rtacha") {
      a = Math.floor(Math.random() * 20) + 2;
      b = Math.floor(Math.random() * 15) + 2;
      op = "*";
      ans = a * b;
    } else {
      a = Math.floor(Math.random() * 12) + 2;
      ans = a * a;
      return { qText: `${a}² = ?`, ans, options: [ans, ans + 4, ans - 4].sort(() => Math.random() - 0.5) };
    }

    const options = [ans, ans + Math.floor(Math.random() * 5 + 1), ans - Math.floor(Math.random() * 5 + 1)].sort(() => Math.random() - 0.5);
    return { qText: `${a} ${op} ${b} = ?`, ans, options };
  };

  const startGame = (selectedLevel: string) => {
    setLevel(selectedLevel);
    setScore(0);
    setQuestionNum(1);
    setCurrentQ(generateQuestion(selectedLevel));
    setStep("game");
  };

  const handleAnswer = (chosen: number) => {
    if (currentQ && chosen === currentQ.ans) {
      setScore((prev) => prev + 1);
    }
    
    if (questionNum < 10) {
      setQuestionNum((prev) => prev + 1);
      setCurrentQ(generateQuestion(level));
    } else {
      setStep("result");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <h1 className="mb-8 text-center text-3xl font-extrabold text-gray-800">
          🧮 Math Marathon
        </h1>

        {/* 1. Til tanlash */}
        {step === "lang" && (
          <div className="flex flex-col gap-4">
            <button onClick={() => { setLang("UZ"); setStep("level"); }} className="rounded-xl bg-blue-600 py-4 text-lg font-bold text-white transition-transform hover:scale-105 active:scale-95">🇺🇿 O'zbek tili</button>
            <button onClick={() => { setLang("RU"); setStep("level"); }} className="rounded-xl bg-blue-600 py-4 text-lg font-bold text-white transition-transform hover:scale-105 active:scale-95">🇷🇺 Русский язык</button>
            <button onClick={() => { setLang("EN"); setStep("level"); }} className="rounded-xl bg-blue-600 py-4 text-lg font-bold text-white transition-transform hover:scale-105 active:scale-95">🇺🇸 English</button>
          </div>
        )}

        {/* 2. Daraja tanlash */}
        {step === "level" && (
          <div className="flex flex-col gap-4 text-center">
            <p className="text-xl font-medium text-gray-600">Qiyinchilikni tanlang:</p>
            {["Oson", "O'rtacha", "Qiyin"].map((l) => (
              <button key={l} onClick={() => startGame(l)} className="rounded-xl border-2 border-purple-500 py-3 text-lg font-bold text-purple-600 transition-colors hover:bg-purple-50">
                {l}
              </button>
            ))}
          </div>
        )}

        {/* 3. O'yin jarayoni */}
        {step === "game" && currentQ && (
          <div className="text-center">
            <div className="mb-6 flex items-center justify-between font-bold text-gray-500">
              <span className="rounded-full bg-gray-100 px-4 py-1">Savol: {questionNum}/10</span>
              <span className="rounded-full bg-green-100 px-4 py-1 text-green-600">Ball: {score}</span>
            </div>
            <div className="mb-8 rounded-2xl bg-gray-50 py-10 text-4xl font-black text-gray-800">
              {currentQ.qText}
            </div>
            <div className="grid grid-cols-1 gap-4">
              {currentQ.options.map((opt, i) => (
                <button key={i} onClick={() => handleAnswer(opt)} className="rounded-2xl bg-orange-500 py-4 text-2xl font-bold text-white shadow-lg transition-all hover:bg-orange-600 active:translate-y-1">
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 4. Natija */}
        {step === "result" && (
          <div className="text-center">
            <div className="mb-4 text-6xl">{score >= 7 ? "🏆" : "😐"}</div>
            <h2 className="mb-2 text-3xl font-bold text-gray-800">
              {score >= 7 ? "Ajoyib natija!" : "Yaxshi urinish!"}
            </h2>
            <p className="mb-8 text-xl text-gray-600">Siz 10 tadan {score} ta ball to'pladingiz.</p>
            <button onClick={() => setStep("lang")} className="rounded-xl bg-green-500 px-10 py-3 text-lg font-bold text-white shadow-lg hover:bg-green-600">
              Qayta boshlash
            </button>
          </div>
        )}
      </div>
    </main>
  );
}