import { useEffect, useMemo, useState } from "react";
import {
  loadHabits, saveHabits, loadLogs, saveLogs, seedIfEmpty,
  toggle, isDone, today, streak, bestStreak, overallStats, uid, PALETTE, lastDays, keyOf,
} from "./lib.js";
import Heatmap from "./components/Heatmap.jsx";

function AddHabit({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("✅");
  const [color, setColor] = useState(PALETTE[0]);
  const EMOJIS = ["✅", "📚", "🏃", "💧", "🌙", "🧘", "🥗", "💪", "✍️", "🎯"];
  if (!open) return <button onClick={() => setOpen(true)} className="w-full border border-dashed border-line rounded-2xl py-3.5 text-mute hover:border-ember hover:text-ember font-medium transition-colors">+ Add a habit</button>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) { onAdd(name.trim(), emoji, color); setName(""); setOpen(false); } }} className="border border-line rounded-2xl p-3 space-y-2 bg-card">
      <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="New habit…" className="w-full rounded-xl border border-line px-3 py-2 text-sm" />
      <div className="flex flex-wrap gap-1">{EMOJIS.map((e) => <button type="button" key={e} onClick={() => setEmoji(e)} className={`w-8 h-8 rounded-lg ${emoji === e ? "bg-ember/15 ring-2 ring-ember" : "bg-paper border border-line"}`}>{e}</button>)}</div>
      <div className="flex items-center gap-2">{PALETTE.map((c) => <button type="button" key={c} onClick={() => setColor(c)} className={`w-6 h-6 rounded-full ${color === c ? "ring-2 ring-offset-1 ring-ink" : ""}`} style={{ background: c }} />)}
        <div className="ml-auto flex gap-2"><button type="button" onClick={() => setOpen(false)} className="text-sm text-mute px-2">Cancel</button><button className="bg-ink text-paper rounded-lg px-3 py-1.5 text-sm font-semibold">Add</button></div></div>
    </form>
  );
}

export default function App() {
  const [habits, setHabits] = useState([]);
  const [logs, setLogs] = useState({});
  const tk = today();
  useEffect(() => { seedIfEmpty(); setHabits(loadHabits()); setLogs(loadLogs()); }, []);
  const persistH = (h) => { setHabits(h); saveHabits(h); };
  const persistL = (l) => { setLogs(l); saveLogs(l); };
  const onToggle = (hid) => persistL(toggle(logs, hid, tk));
  const onAdd = (name, emoji, color) => persistH([...habits, { id: uid(), name, emoji, color }]);
  const onRemove = (hid) => { persistH(habits.filter((h) => h.id !== hid)); const nl = { ...logs }; delete nl[hid]; persistL(nl); };
  const stats = useMemo(() => overallStats(habits, logs), [habits, logs]);
  const doneToday = habits.filter((h) => isDone(logs, h.id, tk)).length;
  const days14 = lastDays(14);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gradient-to-b from-paper to-card border-b border-line">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 pt-8 pb-10">
          <div className="flex items-center justify-between">
            <div className="font-display font-bold text-xl flex items-center gap-2">🔥 Momentum</div>
            <div className="text-sm text-mute">{new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</div>
          </div>
          <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-6">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[.2em] text-mute">Current streak</div>
              <div className="font-display font-bold text-7xl sm:text-8xl leading-none mt-1 flex items-end gap-2 text-ember">{stats.activeStreak}<span className="text-2xl text-mute font-sans font-medium mb-2">days</span></div>
            </div>
            <p className="font-display text-2xl sm:text-3xl text-ink/80 max-w-sm leading-tight">{doneToday}/{habits.length} done today. Keep it going.</p>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-5xl w-full px-5 sm:px-8 py-10 space-y-12">
        <div className="grid grid-cols-3 gap-3">
          {[[`${Math.round(stats.rate * 100)}%`, "30-day completion"], [stats.totalCheckins, "total check-ins"], [habits.length, "active habits"]].map(([v, l]) => (
            <div key={l} className="bg-card rounded-3xl border border-line p-5"><div className="font-display font-bold text-3xl">{v}</div><div className="text-xs text-mute mt-0.5">{l}</div></div>
          ))}
        </div>

        <section>
          <h2 className="font-display text-2xl mb-4">Today</h2>
          <div className="space-y-2.5">
            {habits.map((h) => {
              const done = isDone(logs, h.id, tk);
              return (
                <div key={h.id} className="group flex items-center gap-4 bg-card rounded-2xl border border-line p-3.5">
                  <button onClick={() => onToggle(h.id)} className={`w-11 h-11 rounded-xl grid place-items-center text-xl transition-all ${done ? "text-white scale-100 animate-pop" : "bg-paper border border-line"}`} style={done ? { background: h.color } : {}}>{done ? "✓" : h.emoji}</button>
                  <div className="flex-1"><div className={`font-semibold ${done ? "text-mute line-through" : ""}`}>{h.name}</div><div className="text-xs text-mute">🔥 {streak(logs, h.id)} day streak</div></div>
                  <button onClick={() => onRemove(h.id)} className="opacity-0 group-hover:opacity-100 text-line hover:text-rose-400 text-sm transition-opacity">remove</button>
                </div>
              );
            })}
            <AddHabit onAdd={onAdd} />
          </div>
        </section>

        <Heatmap habits={habits} logs={logs} />

        <section>
          <h2 className="font-display text-2xl mb-4">Your habits</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {habits.map((h) => (
              <div key={h.id} className="bg-card rounded-3xl border border-line p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-semibold"><span className="w-7 h-7 rounded-lg grid place-items-center" style={{ background: h.color + "22" }}>{h.emoji}</span>{h.name}</div>
                  <div className="text-right text-xs"><div className="font-display font-bold text-lg" style={{ color: h.color }}>{streak(logs, h.id)}🔥</div><div className="text-mute">best {bestStreak(logs, h.id)}</div></div>
                </div>
                <div className="flex gap-1 mt-4">{days14.map((d, i) => { const on = isDone(logs, h.id, keyOf(d)); return <div key={i} title={keyOf(d)} className="flex-1 h-7 rounded-md" style={{ background: on ? h.color : "#ece3d8" }} />; })}</div>
                <div className="text-[10px] text-mute mt-1 text-right">last 14 days</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-card">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-6 text-sm text-mute flex flex-wrap justify-between gap-2">
          <span>Momentum — a calm, local-first habit tracker. Your data stays in your browser.</span>
          <span>Built for WebChamp · no sign-up</span>
        </div>
      </footer>
    </div>
  );
}
