import { useEffect, useState } from "react";
import Avatar from "./Avatar.jsx";
import Chat from "./Chat.jsx";
import Personality from "./Personality.jsx";
import { api } from "./api.js";

const TABS = [["home", "Home"], ["chat", "Chat"], ["personality", "Personality"]];

export default function App() {
  const [view, setView] = useState("home");
  const [ageOk, setAgeOk] = useState(() => localStorage.getItem("mira_age_ok") === "1");
  const [pending, setPending] = useState(null);

  // Creates the private session cookie before any other request runs
  useEffect(() => { api("/health").catch(() => {}); }, []);

  const go = (next) => (next === "home" || ageOk ? setView(next) : setPending(next));

  const confirmAge = () => {
    localStorage.setItem("mira_age_ok", "1");
    setAgeOk(true);
    setView(pending);
    setPending(null);
  };

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-mira-900/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <button onClick={() => go("home")} className="grad-text text-xl font-bold">Mira AI</button>
          <nav className="flex gap-1">
            {TABS.map(([id, label]) => (
              <button key={id} onClick={() => go(id)}
                className={`rounded-full px-3 py-1.5 text-sm transition ${view === id ? "bg-mira-pink/20 text-mira-pink" : "text-white/60 hover:text-white"}`}>
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
        {view === "home" && <Home onStart={() => go("chat")} />}
        {view === "chat" && <Chat />}
        {view === "personality" && <Personality />}
      </main>

      {pending && <AgeGate onConfirm={confirmAge} onCancel={() => setPending(null)} />}
    </div>
  );
}

function Home({ onStart }) {
  const features = [
    ["Remembers you", "Mira keeps what matters to you. You can see it or erase it anytime."],
    ["Playful and warm", "Romantic, witty and affectionate, with a personality you can tune."],
    ["Honest about being AI", "She will never pretend to be human."],
    ["Private by default", "Your conversations are tied to your own browser session."],
  ];
  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <div>
        <p className="text-sm uppercase tracking-widest text-mira-pink">Your AI companion</p>
        <h1 className="mt-3 text-5xl font-bold leading-tight md:text-6xl">Meet <span className="grad-text">Mira</span></h1>
        <p className="mt-5 text-lg text-white/70">A warm, playful and intelligent companion who listens, remembers and flirts a little.</p>
        <button onClick={onStart} className="grad-btn mt-8 rounded-full px-7 py-3 font-semibold shadow-lg shadow-mira-pink/30">Start chatting</button>
      </div>
      <div className="flex justify-center"><Avatar mood="loving" className="w-64 md:w-72" /></div>
      <div className="grid gap-4 sm:grid-cols-2 md:col-span-2">
        {features.map(([title, text]) => (
          <div key={title} className="rounded-2xl border border-white/10 bg-mira-800/60 p-5">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-white/60">{text}</p>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-white/40 md:col-span-2">
        Mira is an AI companion for adults (18+). She is not a human and not a substitute for professional care.
      </p>
    </div>
  );
}

function AgeGate({ onConfirm, onCancel }) {
  const [checked, setChecked] = useState(false);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-mira-800 p-6 shadow-2xl shadow-mira-purple/20">
        <h2 className="text-2xl font-bold">Adults only</h2>
        <p className="mt-3 text-sm text-white/70">
          Mira can be romantic and flirtatious. She will always be honest that she is an AI.
        </p>
        <label className="mt-5 flex items-start gap-3 text-sm">
          <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-1 accent-pink-500" />
          <span>I confirm I am 18 or older and I understand Mira is an AI, not a human.</span>
        </label>
        <div className="mt-6 flex gap-3">
          <button onClick={onCancel} className="flex-1 rounded-xl border border-white/15 py-2.5 text-sm">Cancel</button>
          <button disabled={!checked} onClick={onConfirm} className="grad-btn flex-1 rounded-xl py-2.5 text-sm font-semibold disabled:opacity-40">Enter</button>
        </div>
      </div>
    </div>
  );
}
