"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Admin() {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState("");
  const [questions, setQuestions] = useState([]);
  const [newQ, setNewQ] = useState({ qText: "", ans: "" });
  
  const [showSettings, setShowSettings] = useState(false);
  const [newPass, setNewPass] = useState("");

  const API_URL = "https://tgbot-api.onrender.com/api/questions";

  const getStoredPassword = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("admin_password") || "admin123";
    }
    return "admin123";
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === getStoredPassword()) {
      setIsAdmin(true);
      fetchQuestions();
    } else {
      alert("Xato parol! ❌");
    }
  };

  const changePassword = () => {
    if (newPass.length < 4) {
      alert("Parol kamida 4 ta belgidan iborat bo'lishi kerak!");
      return;
    }
    localStorage.setItem("admin_password", newPass);
    alert("Parol muvaffaqiyatli o'zgartirildi! ✅");
    setNewPass("");
    setShowSettings(false);
  };

  const fetchQuestions = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setQuestions(data);
    } catch (err) { console.error(err); }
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
    if(!confirm("Haqiqatan ham o'chirmoqchimisiz?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchQuestions();
  };

  // --- 1. LOGIN EKRANI (Premium Dark) ---
  if (!isAdmin) {
    return (
      <main className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-indigo-600/20 rounded-full blur-[120px]"></div>
        <div className="w-full max-w-sm bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative z-10 text-center">
          <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/20">
            <span className="text-4xl text-white">🔐</span>
          </div>
          <h2 className="text-2xl font-black text-white mb-2">Admin Panel</h2>
          <p className="text-slate-400 text-sm mb-8">Boshqaruv uchun parolni kiriting</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:ring-2 focus:ring-indigo-500 text-center transition-all"
            />
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-black shadow-lg transition-all active:scale-95">
              KIRISH
            </button>
            <button type="button" onClick={() => router.push("/")} className="text-slate-500 text-sm hover:text-slate-300 transition-colors">
              Orqaga qaytish
            </button>
          </form>
        </div>
      </main>
    );
  }

  // --- 2. ASOSIY ADMIN DASHBOARD ---
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center p-4 md:p-8 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-[150px]"></div>

      <div className="w-full max-w-2xl bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl z-10 flex flex-col">
        
        {/* Header */}
        <div className="p-6 md:p-8 border-b border-white/10 flex justify-between items-center bg-white/5">
          <div>
            <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">Boshqaruv</h2>
            <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mt-1">Savollar Bazasi</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowSettings(!showSettings)} className="p-3 bg-white/5 rounded-xl hover:bg-white/10 border border-white/10 text-white transition-all active:scale-90">
              ⚙️
            </button>
            <button onClick={() => router.push("/")} className="p-3 bg-white/5 rounded-xl hover:bg-red-500 border border-white/10 text-white transition-all active:scale-90">
              ❌
            </button>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-8 overflow-y-auto">
          
          {/* Parol o'zgartirish (Settings) */}
          {showSettings && (
            <div className="p-6 bg-indigo-500/10 rounded-3xl border border-indigo-500/20 animate-in slide-in-from-top-4 duration-300">
              <label className="block text-indigo-300 font-bold mb-3 text-[10px] uppercase tracking-widest">Admin parolini yangilash</label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="text" 
                  value={newPass} 
                  onChange={(e) => setNewPass(e.target.value)} 
                  placeholder="Yangi parol..." 
                  className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 text-white outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button onClick={changePassword} className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-black hover:bg-indigo-500 transition-all active:scale-95">
                  SAQLASH
                </button>
              </div>
            </div>
          )}

          {/* Yangi savol qo'shish */}
          <section>
            <h3 className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-4 ml-1">Yangi misol qo'shish</h3>
            <form onSubmit={addQuestion} className="flex flex-col gap-3 p-4 bg-white/5 rounded-3xl border border-white/10 shadow-inner">
              <input 
                value={newQ.qText} 
                onChange={e => setNewQ({...newQ, qText: e.target.value})} 
                placeholder="Misol (masalan: 50 * 2)" 
                className="w-full p-4 rounded-2xl bg-slate-900/50 border border-white/10 text-white outline-none focus:border-indigo-500 transition-all shadow-lg"
              />
              <div className="flex gap-2">
                <input 
                  value={newQ.ans} 
                  onChange={e => setNewQ({...newQ, ans: e.target.value})} 
                  placeholder="Javob" 
                  className="flex-1 p-4 rounded-2xl bg-slate-900/50 border border-white/10 text-white outline-none focus:border-indigo-500 transition-all shadow-lg"
                />
                <button type="submit" className="w-16 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black transition-all active:scale-90 text-2xl shadow-lg shadow-indigo-600/20">
                  +
                </button>
              </div>
            </form>
          </section>

          {/* Savollar ro'yxati */}
          <section className="space-y-4">
            <h3 className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-2 ml-1">Ro'yxat ({questions.length})</h3>
            
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {questions.length === 0 ? (
                <div className="text-center py-10 opacity-30">
                  <p className="text-white text-sm italic italic uppercase tracking-widest">Baza bo'sh...</p>
                </div>
              ) : (
                questions.map(q => (
                  <div key={q.id} className="group flex justify-between items-center p-5 bg-white/5 rounded-2xl border border-white/5 hover:border-indigo-500/30 hover:bg-white/10 transition-all gap-4">
                    <div className="flex flex-col">
                      <span className="text-[9px] text-indigo-400 font-bold uppercase mb-1">ID: #{q.id.toString().slice(-4)}</span>
                      <span className="font-bold text-white text-lg">{q.qText} = <span className="text-indigo-400">{q.ans}</span></span>
                    </div>
                    <button 
                      onClick={() => deleteQuestion(q.id)} 
                      className="opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-all font-bold text-xs"
                    >
                      O'CHIRISH
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(99, 102, 241, 0.5);
        }
      `}</style>
    </main>
  );
}