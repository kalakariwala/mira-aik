import { useEffect, useRef, useState } from "react";
import Avatar from "./Avatar.jsx";
import { api } from "./api.js";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [mood, setMood] = useState("neutral");
  const endRef = useRef(null);

  useEffect(() => {
    api("/history").then((d) => setMessages(d.messages)).catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, busy]);

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    setError("");
    setMessages((m) => [...m, { role: "user", content: text }]);
    setBusy(true);
    try {
      const d = await api("/chat", { method: "POST", body: JSON.stringify({ message: text }) });
      setMessages((m) => [...m, { role: "assistant", content: d.reply }]);
      setMood(d.mood);
    } catch (err) {
      setError(err.message);
      setInput(text);
      setMessages((m) => m.slice(0, -1));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-[240px_1fr]">
      <aside className="flex flex-col items-center rounded-3xl border border-white/10 bg-mira-800/60 p-6 md:self-start">
        <Avatar mood={mood} talking={busy} className="w-40 md:w-full" />
        <p className="mt-2 font-semibold">Mira</p>
        <p className="text-xs text-white/50">AI companion · {busy ? "typing…" : "online"}</p>
      </aside>

      <section className="flex h-[70dvh] min-h-[420px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-mira-800/60">
        <div className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-6">
          {messages.length === 0 && !busy && (
            <p className="pt-20 text-center text-sm text-white/50">Say hello to Mira. Anything important you share, she'll remember.</p>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <p className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "grad-btn rounded-br-md" : "rounded-bl-md bg-white/10"}`}>
                {m.content}
              </p>
            </div>
          ))}
          {busy && (
            <div className="flex justify-start">
              <div className="flex gap-1.5 rounded-2xl rounded-bl-md bg-white/10 px-4 py-3.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="dot h-2 w-2 rounded-full bg-mira-pink" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {error && <p className="mx-4 mb-2 rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}

        <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-end gap-2 border-t border-white/10 p-3 sm:p-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            rows={1}
            maxLength={2000}
            placeholder="Message Mira…"
            className="max-h-32 flex-1 resize-none rounded-2xl border border-white/10 bg-mira-900 px-4 py-2.5 text-sm outline-none focus:border-mira-purple"
          />
          <button type="submit" disabled={busy || !input.trim()} className="grad-btn rounded-2xl px-5 py-2.5 text-sm font-semibold disabled:opacity-40">
            Send
          </button>
        </form>
      </section>
    </div>
  );
}
