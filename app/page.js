"use client";
import { useState, useEffect } from "react";

const strings = {
  UZ: {
    title: "MATEMATIKA",
    start: "O'yinni boshlash 🚀",
    admin: "Admin Panel ⚙️",
    count: "Bazadagi misollar: ",
    question: "Savol",
    score: "Ball",
    finish: "Tamom!",
    result: "Natija",
    back: "Asosiy menyu",
    addTitle: "Yangi misol qo'shish",
    listTitle: "Mavjud misollar",
    placeholderQ: "Misol (masalan: 5 * 5)",
    placeholderA: "Javob",
    delete: "O'chirish",
    noQuestions: "Avval admin paneldan misollar qo'shing!",
    emptyList: "Hali misollar yo'q"
  },
  RU: {
    title: "МАТЕМАТИКА",
    start: "Начать игру 🚀",
    admin: "Админ Панель ⚙️",
    count: "Примеров в базе: ",
    question: "Вопрос",
    score: "Баллы",
    finish: "Готово!",
    result: "Результат",
    back: "В меню",
    addTitle: "Добавить пример",
    listTitle: "Список примеров",
    placeholderQ: "Пример (напр: 5 * 5)",
    placeholderA: "Ответ",
    delete: "Удалить",
    noQuestions: "Сначала добавьте примеры в админ панели!",
    emptyList: "Примеров пока нет"
  },
  EN: {
    title: "MATH MASTER",
    start: "Start Game 🚀",
    admin: "Admin Panel ⚙️",
    count: "Total questions: ",
    question: "Question",
    score: "Score",
    finish: "Finished!",
    result: "Result",
    back: "Back to Menu",
    addTitle: "Add New Question",
    listTitle: "Existing Questions",
    placeholderQ: "Question (ex: 5 * 5)",
    placeholderA: "Answer",
    delete: "Delete",
    noQuestions: "Add questions in Admin Panel first!",
    emptyList: "No questions yet"
  }
};

export default function MathApp() {
  const [lang, setLang] = useState("UZ");
  const [mode, setMode] = useState("lang_select"); // lang_select, menu, game, admin, result
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(null);
  const [score, setScore] = useState(0);
  const [step, setStep] = useState(0);
  const [gameQuestions, setGameQuestions] = useState([]);
  
  const API_URL = "https://tgbot-api.onrender.com/api/questions";
  const [newQ, setNewQ] = useState({ qText: "", ans: "" });

  const t = strings[lang];

  const fetchQuestions = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setQuestions(data);
    } catch (error) {
      console.error("Backend error:", error);
    }
  };

  useEffect(() => { fetchQuestions(); }, []);

  const startGame = () => {
    if (questions.length === 0) {
      alert(t.noQuestions);
      return;
    }
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    setGameQuestions(shuffled);
    setScore(0);
    setStep(1);
    setupQuestion(shuffled[0]);
    setMode("game");
  };

  const setupQuestion = (q) => {
    if (!q) return;
    const options = [
      q.ans, 
      q.ans + Math.floor(Math.random() * 5 + 1), 
      q.ans - Math.floor(Math.random() * 5 + 1)
    ].sort(() => Math.random() - 0.5);
    setCurrentQ({ ...q, options });
  };

  const handleAnswer = (val) => {
    if (val === currentQ.ans) setScore(score + 1);
    const maxSteps = Math.min(10, gameQuestions.length);
    if (step < maxSteps) {
      const nextQ = gameQuestions[step];
      setStep(step + 1);
      setupQuestion(nextQ);
    } else {
      setMode("result");
    }
  };

  const addQuestion = async (e) => {
    e.preventDefault();
    if (!newQ.qText || !newQ.ans) return;
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newQ),
    });
    setNewQ({ qText: "", ans: "" });
    fetchQuestions();
  };

  const deleteQuestion = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchQuestions();
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8 border border-gray-200">
        
        {/* Til Tanlash Sahifasi */}
        {mode === "lang_select" && (
          <div className="text-center">
            <h1 className="text-3xl font-black mb-8 text-gray-800 underline decoration-indigo-500">CHOOSE LANGUAGE</h1>
            <div className="flex flex-col gap-4">
              <button onClick={() => { setLang("UZ"); setMode("menu"); }} className="py-4 bg-white border-2 border-indigo-500 text-indigo-600 rounded-2xl font-bold text-xl hover:bg-indigo-50 transition">🇺🇿 O'zbekcha</button>
              <button onClick={() => { setLang("RU"); setMode("menu"); }} className="py-4 bg-white border-2 border-indigo-500 text-indigo-600 rounded-2xl font-bold text-xl hover:bg-indigo-50 transition">🇷🇺 Русский</button>
              <button onClick={() => { setLang("EN"); setMode("menu"); }} className="py-4 bg-white border-2 border-indigo-500 text-indigo-600 rounded-2xl font-bold text-xl hover:bg-indigo-50 transition">🇺🇸 English</button>
            </div>
          </div>
        )}

        {/* Asosiy Menyu */}
        {mode === "menu" && (
          <div className="text-center animate-in fade-in duration-300">
            <h1 className="text-4xl font-black text-indigo-700 mb-10">{t.title}</h1>
            <div className="flex flex-col gap-5">
              <button onClick={startGame} className="bg-indigo-600 text-white py-5 rounded-2xl font-bold text-2xl hover:bg-indigo-700 shadow-lg transition active:scale-95">
                {t.start}
              </button>
              <button onClick={() => setMode("admin")} className="bg-white border-2 border-indigo-100 text-indigo-600 py-4 rounded-2xl font-semibold text-lg hover:bg-indigo-50 transition">
                {t.admin}
              </button>
              <button onClick={() => setMode("lang_select")} className="text-gray-400 text-sm hover:underline">🌐 Change Language</button>
              <p className="text-gray-400 text-sm italic">{t.count} {questions.length}</p>
            </div>
          </div>
        )}

        {/* O'yin */}
        {mode === "game" && currentQ && (
          <div className="text-center">
            <div className="flex justify-between text-sm font-bold text-gray-400 mb-8 px-2">
              <span className="bg-gray-100 px-3 py-1 rounded-full text-indigo-500">{t.question}: {step}/{Math.min(10, gameQuestions.length)}</span>
              <span className="bg-green-50 px-3 py-1 rounded-full text-green-600">{t.score}: {score}</span>
            </div>
            <div className="text-5xl font-black mb-10 p-12 bg-indigo-50 rounded-3xl text-indigo-900 border border-indigo-100 shadow-inner">
              {currentQ.qText} = ?
            </div>
            <div className="grid grid-cols-1 gap-4">
              {currentQ.options.map((opt, i) => (
                <button key={i} onClick={() => handleAnswer(opt)} className="bg-white border-2 border-gray-100 py-5 rounded-2xl text-2xl font-bold text-gray-700 hover:border-indigo-500 hover:bg-indigo-50 transition shadow-sm active:scale-95">
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Natija */}
        {mode === "result" && (
          <div className="text-center py-6">
            <div className="text-8xl mb-6">🏆</div>
            <h2 className="text-3xl font-black text-gray-800 mb-2">{t.finish}</h2>
            <p className="text-gray-500 mb-10 text-xl">{t.result}: <span className="text-indigo-600 font-bold">{score}</span> / {Math.min(10, gameQuestions.length)}</p>
            <button onClick={() => setMode("menu")} className="w-full bg-green-500 text-white py-5 rounded-2xl font-bold text-xl shadow-lg hover:bg-green-600">
              {t.back}
            </button>
          </div>
        )}

        {/* Admin Panel */}
        {mode === "admin" && (
          <div className="animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-gray-800">{t.admin}</h2>
              <button onClick={() => setMode("menu")} className="text-gray-400 text-3xl font-bold">×</button>
            </div>
            
            <form onSubmit={addQuestion} className="bg-gray-50 p-4 rounded-2xl mb-8 border border-gray-100">
              <p className="text-xs font-bold text-gray-400 uppercase mb-3 px-1">{t.addTitle}</p>
              <div className="flex flex-col gap-3">
                <input value={newQ.qText} onChange={e => setNewQ({...newQ, qText: e.target.value})} placeholder={t.placeholderQ} className="p-4 rounded-xl border border-gray-200 outline-none focus:border-indigo-500 shadow-sm"/>
                <div className="flex gap-3">
                  <input value={newQ.ans} onChange={e => setNewQ({...newQ, ans: e.target.value})} placeholder={t.placeholderA} className="p-4 rounded-xl border border-gray-200 outline-none focus:border-indigo-500 w-full shadow-sm"/>
                  <button type="submit" className="bg-indigo-600 text-white px-8 rounded-xl font-bold hover:bg-indigo-700 shadow-md">+</button>
                </div>
              </div>
            </form>

            <div className="max-h-64 overflow-y-auto pr-2">
              <p className="text-xs font-bold text-gray-400 uppercase mb-3 px-1">{t.listTitle}</p>
              {questions.length === 0 ? <p className="text-center py-4 text-gray-400 italic">{t.emptyList}</p> : 
                questions.map(q => (
                  <div key={q.id} className="flex justify-between items-center p-4 bg-white rounded-xl border border-gray-100 mb-2 shadow-sm">
                    <span className="font-bold text-gray-700">{q.qText} = {q.ans}</span>
                    <button onClick={() => deleteQuestion(q.id)} className="text-red-400 hover:text-red-600 font-bold px-2">{t.delete}</button>
                  </div>
                ))
              }
            </div>
          </div>
        )}
      </div>
    </main>
  );
}