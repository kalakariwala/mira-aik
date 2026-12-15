import { useEffect, useState } from "react";
import { api } from "./api.js";

const DEFAULTS = { user_name: "", nickname: "", about: "", warmth: 7, playfulness: 6, flirtatiousness: 5 };
const SLIDERS = [["warmth", "Warmth"], ["playfulness", "Playfulness"], ["flirtatiousness", "Flirtatiousness"]];
const field = "mt-1 w-full rounded-xl border border-white/10 bg-mira-900 px-4 py-2.5 text-sm outline-none focus:border-mira-purple";

export default function Personality() {
  const [s, setS] = useState(DEFAULTS);
  const [memories, setMemories] = useState([]);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api("/settings"), api("/memories")])
      .then(([st, mem]) => { setS({ ...DEFAULTS, ...st.settings }); setMemories(mem.memories); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const set = (key) => (e) => setS((prev) => ({ ...prev, [key]: e.target.value }));

  async function save(e) {
    e.preventDefault();
    setError("");
    setStatus("");
    try {
      const d = await api("/settings", { method: "PUT", body: JSON.stringify(s) });
      setS({ ...DEFAULTS, ...d.settings });
      setStatus("Saved. Mira will use this from your next message.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function forgetEverything() {
    if (!window.confirm("Delete Mira's memories, your chat history and these settings? This cannot be undone.")) return;
    try {
      await api("/data", { method: "DELETE" });
      setS(DEFAULTS);
      setMemories([]);
      setStatus("Everything has been deleted.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <form onSubmit={save} className="space-y-5 rounded-3xl border border-white/10 bg-mira-800/60 p-6">
        <h2 className="text-xl font-semibold">Personality</h2>
        {loading && <p className="text-sm text-white/50">Loading…</p>}
        <label className="block text-sm">Your name
          <input className={field} maxLength={40} value={s.user_name} onChange={set("user_name")} />
        </label>
        <label className="block text-sm">What Mira calls you
          <input className={field} maxLength={40} value={s.nickname} onChange={set("nickname")} />
        </label>
        <label className="block text-sm">About you
          <textarea rows={3} className={`${field} resize-none`} maxLength={500} value={s.about} onChange={set("about")} placeholder="Interests, what you enjoy talking about…" />
        </label>
        {SLIDERS.map(([key, label]) => (
          <label key={key} className="block text-sm">
            <span className="flex justify-between"><span>{label}</span><span className="text-mira-pink">{s[key]}/10</span></span>
            <input type="range" min="1" max="10" value={s[key]} onChange={set(key)} className="mt-2 w-full accent-pink-500" />
          </label>
        ))}
        <button className="grad-btn w-full rounded-xl py-2.5 font-semibold">Save personality</button>
        {status && <p className="text-sm text-emerald-300">{status}</p>}
        {error && <p className="text-sm text-red-300">{error}</p>}
      </form>

      <div className="space-y-6">
        <section className="rounded-3xl border border-white/10 bg-mira-800/60 p-6">
          <h2 className="text-xl font-semibold">What Mira remembers</h2>
          {memories.length ? (
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-white/80">
              {memories.map((m, i) => <li key={i}>{m}</li>)}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-white/50">Nothing yet. Mira saves important details as you chat.</p>
          )}
        </section>

        <section className="rounded-3xl border border-white/10 bg-mira-800/60 p-6">
          <h2 className="text-xl font-semibold">Privacy</h2>
          <p className="mt-2 text-sm text-white/60">
            Your data is tied to this browser through a private session cookie. Your messages are sent to OpenAI to generate Mira's replies.
          </p>
          <button onClick={forgetEverything} className="mt-4 rounded-xl border border-red-400/40 px-4 py-2 text-sm text-red-300 hover:bg-red-500/10">
            Forget everything
          </button>
        </section>
      </div>
    </div>
  );
}
