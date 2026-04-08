"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const strings = {
  UZ: { title: "MATEMATIKA", start: "O'yinni boshlash 🚀", admin: "Admin Panel ⚙️", count: "Bazadagi misollar: " },
  RU: { title: "МАТЕМАТИКА", start: "Начать игру 🚀", admin: "Админ Панель ⚙️", count: "Примеров в базе: " },
  EN: { title: "MATH MASTER", start: "Start Game 🚀", admin: "Admin Panel ⚙️", count: "Total questions: " }
};

export default function Home() {
  const router = useRouter();
  const [lang, setLang] = useState("UZ");
  const [mode, setMode] = useState("lang_select");
  const [qCount, setQCount] = useState(0);

  useEffect(() => {
    fetch("https://tgbot-api.onrender.com/api/questions")
      .then(res => res.json())
      .then(data => setQCount(data.length))
      .catch(err => console.error(err));
      
    const savedLang = localStorage.getItem("lang");
    if (savedLang) {
      setLang(savedLang);
      setMode("menu");
    }
  }, []);

  const selectLanguage = (l) => {
    setLang(l);
    localStorage.setItem("lang", l);
    setMode("menu");
  };

  const t = strings[lang];

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Orqa fondagi bezak doiralar */}
      <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-indigo-600/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-purple-600/20 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-sm bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative z-10">
        {mode === "lang_select" ? (
          <div className="text-center animate-in fade-in zoom-in duration-500">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🌐</span>
            </div>
            <h1 className="text-2xl font-black mb-8 text-white tracking-tight">TILNI TANLANG</h1>
            
            <div className="flex flex-col gap-3">
              {[
                { code: "UZ", label: "O'zbekcha", flag: "🇺🇿" },
                { code: "RU", label: "Русский", flag: "🇷🇺" },
                { code: "EN", label: "English", flag: "🇺🇸" }
              ].map((item) => (
                <button 
                  key={item.code} 
                  onClick={() => selectLanguage(item.code)} 
                  className="group flex items-center justify-between p-4 bg-white/5 border border-white/10 text-white rounded-2xl font-bold text-lg hover:bg-white/10 hover:border-indigo-500/50 transition-all active:scale-95"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-2xl">{item.flag}</span>
                    {item.label}
                  </span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400">→</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Logo qismi */}
            <div className="w-20 h-20 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-500/30 rotate-3">
              <span className="text-4xl font-black text-white">∑</span>
            </div>

            <h1 className="text-3xl font-black text-white mb-2 tracking-tighter uppercase">{t.title}</h1>
            <p className="text-indigo-200/50 text-xs font-bold tracking-[0.2em] mb-10 uppercase">Arifmetik trenajyor</p>
            
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => router.push("/game")} 
                className="group relative overflow-hidden bg-indigo-600 text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-indigo-600/20 active:scale-95 transition-all"
              >
                <span className="relative z-10">{t.start}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/0 via-white/10 to-indigo-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              </button>

              <button 
                onClick={() => router.push("/admin")} 
                className="bg-white/5 border border-white/10 text-white/80 py-4 rounded-2xl font-bold text-md hover:bg-white/10 hover:text-white transition-all active:scale-95"
              >
                {t.admin}
              </button>

              <div className="flex flex-col items-center gap-4 mt-6">
                <button 
                  onClick={() => setMode("lang_select")} 
                  className="flex items-center gap-2 text-slate-400 text-sm hover:text-indigo-400 transition-colors font-medium"
                >
                  <span>🌐</span> Change Language
                </button>
                
                <div className="px-4 py-2 bg-indigo-500/10 rounded-full border border-indigo-500/20">
                  <p className="text-indigo-300/80 text-[10px] font-bold uppercase tracking-widest">
                    {t.count} <span className="text-white ml-1">{qCount}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer uchun kichik eslatma (ixtiyoriy) */}
      <p className="absolute bottom-6 text-slate-600 text-[10px] font-medium tracking-widest uppercase">
        Created by Zoirbek 😎
      </p>
    </main>
  );
}