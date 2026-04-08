"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const strings = {
  UZ: { question: "Savol", score: "Ball", finish: "Tamom!", result: "Natija", back: "Asosiy menyu", loading: "Yuklanmoqda..." },
  RU: { question: "Вопрос", score: "Баллы", finish: "Готово!", result: "Результат", back: "В меню", loading: "Загрузка..." },
  EN: { question: "Question", score: "Score", finish: "Finished!", result: "Result", back: "Back to Menu", loading: "Loading..." }
};

export default function Game() {
  const router = useRouter();
  const [lang, setLang] = useState("UZ");
  const [gameQuestions, setGameQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(null);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "UZ";
    setLang(savedLang);
    
    fetch("https://tgbot-api.onrender.com/api/questions")
      .then(res => res.json())
      .then(data => {
        if (!data || data.length === 0) {
          alert("Savollar topilmadi!");
          router.push("/");
          return;
        }
        const shuffled = [...data].sort(() => Math.random() - 0.5);
        setGameQuestions(shuffled);
        setStep(1);
        setupQuestion(shuffled[0]);
      })
      .catch(err => {
        console.error(err);
        router.push("/");
      });
  }, []);

  const setupQuestion = (q) => {
    // Variantlarni generatsiya qilish (to'g'ri javob va 2 ta tasodifiy yaqin son)
    const options = Array.from(new Set([
        q.ans, 
        Number(q.ans) + (Math.floor(Math.random() * 5) + 1), 
        Number(q.ans) - (Math.floor(Math.random() * 3) + 1)
    ])).sort(() => Math.random() - 0.5);
    
    setCurrentQ({ ...q, options });
  };

  const handleAnswer = (val) => {
    if (val === currentQ.ans) setScore(score + 1);
    
    const maxItems = Math.min(10, gameQuestions.length);
    if (step < maxItems) {
      setupQuestion(gameQuestions[step]);
      setStep(step + 1);
    } else {
      setIsFinished(true);
    }
  };

  const t = strings[lang];
  const maxSteps = Math.min(10, gameQuestions.length);
  const progressPercent = (step / maxSteps) * 100;

  if (!currentQ && !isFinished) {
    return (
      <main className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-indigo-500 font-bold animate-pulse text-xl tracking-[0.2em]">{t.loading}</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px]"></div>

      <div className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-6 md:p-8 shadow-2xl relative z-10">
        {!isFinished ? (
          <div className="animate-in fade-in zoom-in duration-500">
            {/* Header: Score & Progress */}
            <div className="flex justify-between items-end mb-6">
              <div className="flex flex-col">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">{t.question}</span>
                <span className="text-white text-2xl font-black">{step}<span className="text-indigo-500">/</span>{maxSteps}</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">{t.score}</span>
                <span className="text-emerald-400 text-2xl font-black">{score}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-white/5 rounded-full mb-10 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            {/* Question Card */}
            <div className="text-center py-12 px-4 bg-white/5 border border-white/10 rounded-[2rem] mb-8 shadow-inner">
              <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter drop-shadow-lg">
                {currentQ.qText} <span className="text-indigo-500">= ?</span>
              </h2>
            </div>

            {/* Answer Options */}
            <div className="grid gap-3">
              {currentQ.options.map((opt, i) => (
                <button 
                  key={i} 
                  onClick={() => handleAnswer(opt)} 
                  className="group relative overflow-hidden bg-white/5 border border-white/10 py-5 rounded-2xl text-2xl font-bold text-white hover:bg-white/10 hover:border-indigo-500/50 transition-all active:scale-[0.97]"
                >
                  <span className="relative z-10">{opt}</span>
                  <div className="absolute inset-0 bg-indigo-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* --- FINISH SCREEN --- */
          <div className="text-center py-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="relative inline-block mb-8">
                <div className="absolute inset-0 bg-yellow-400/20 blur-3xl rounded-full"></div>
                <div className="text-8xl relative z-10 animate-bounce">🏆</div>
            </div>
            
            <h2 className="text-4xl font-black text-white mb-2 tracking-tight">{t.finish}</h2>
            <p className="text-slate-400 mb-10 text-lg uppercase tracking-widest font-medium">
                {t.result}: <span className="text-emerald-400 font-black text-2xl ml-2">{score}</span>
            </p>

            <button 
                onClick={() => router.push("/")} 
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-5 rounded-[1.5rem] font-black text-xl shadow-xl shadow-indigo-600/20 active:scale-95 transition-all"
            >
                {t.back}
            </button>
          </div>
        )}
      </div>
      
      {/* Footer Decoration */}
      <p className="absolute bottom-6 text-slate-700 text-[10px] font-black uppercase tracking-[0.4em]">
        Math Brain V2.0
      </p>
    </main>
  );
}