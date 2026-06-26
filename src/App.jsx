import { useEffect, useMemo, useState } from "react";
import {
  loadHabits, saveHabits, loadLogs, saveLogs, seedIfEmpty,
  toggle, isDone, today, streak, overallStats, uid, PALETTE,
} from "./lib.js";
import Heatmap from "./components/Heatmap.jsx";

function AddHabit({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("✅");
  const [color, setColor] = useState(PALETTE[0]);
  const EMOJIS = ["✅", "📚", "🏃", "💧", "🌙", "🧘", "🥗", "💪", "✍️", "🎯"];
  if (!open) return (
    <button onClick={() => setOpen(true)}
      className="w-full border-2 border-dashed border-slate-300 rounded-xl py-3 text-slate-500 hover:border-indigo-400 hover:text-indigo-600 font-medium">+ Add habit</button>
  );
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) { onAdd(name.trim(), emoji, color); setName(""); setOpen(false); } }}
      className="border border-slate-200 rounded-xl p-3 space-y-2 bg-slate-50">
      <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="New habit name…"
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
      <div className="flex flex-wrap gap-1">
        {EMOJIS.map((e) => <button type="button" key={e} onClick={() => setEmoji(e)}
          className={`w-8 h-8 rounded-lg ${emoji === e ? "bg-indigo-100 ring-2 ring-indigo-400" : "bg-white border border-slate-200"}`}>{e}</button>)}
      </div>
      <div className="flex items-center gap-2">
        {PALETTE.map((c) => <button type="button" key={c} onClick={() => setColor(c)}
          className={`w-6 h-6 rounded-full ${color === c ? "ring-2 ring-offset-1 ring-slate-900" : ""}`} style={{ background: c }} />)}
        <div className="ml-auto flex gap-2">
          <button type="button" onClick={() => setOpen(false)} className="text-sm text-slate-500 px-2">Cancel</button>
          <button className="bg-indigo-600 text-white rounded-lg px-3 py-1.5 text-sm font-semibold">Add</button>
        </div>
      </div>
    </form>
  );
}

function Stat({ label, value, sub }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="text-2xl font-extrabold text-slate-900">{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
      {sub && <div className="text-[11px] text-slate-400 mt-0.5">{sub}</div>}
    </div>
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

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
        <div className="mx-auto max-w-5xl px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold flex items-center gap-2">🔥 Momentum</h1>
            <p className="text-indigo-100 text-sm">Build better habits, one day at a time.</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-extrabold">{stats.activeStreak}</div>
            <div className="text-indigo-100 text-xs">day streak</div>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-5xl w-full px-4 py-8 space-y-8">
        <div className="grid grid-cols-3 gap-3">
          <Stat label="Active streak" value={`${stats.activeStreak}d`} sub="consecutive active days" />
          <Stat label="30-day completion" value={`${Math.round(stats.rate * 100)}%`} sub="across all habits" />
          <Stat label="Total check-ins" value={stats.totalCheckins} sub="all time" />
        </div>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold">Today <span className="text-slate-400 font-normal text-sm">· {doneToday}/{habits.length} done</span></h2>
            <span className="text-sm text-slate-400">{new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}</span>
          </div>
          <div className="space-y-2">
            {habits.map((h) => {
              const done = isDone(logs, h.id, tk);
              return (
                <div key={h.id} className="group flex items-center gap-3 bg-white rounded-xl border border-slate-200 p-3">
                  <button onClick={() => onToggle(h.id)}
                    className={`w-9 h-9 rounded-lg grid place-items-center text-lg transition ${done ? "text-white" : "bg-slate-100"}`}
                    style={done ? { background: h.color } : {}}>{done ? "✓" : h.emoji}</button>
                  <div className="flex-1">
                    <div className={`font-medium ${done ? "text-slate-400 line-through" : ""}`}>{h.name}</div>
                    <div className="text-xs text-slate-400">🔥 {streak(logs, h.id)} day streak</div>
                  </div>
                  <button onClick={() => onRemove(h.id)} className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-rose-500 text-sm">remove</button>
                </div>
              );
            })}
            <AddHabit onAdd={onAdd} />
          </div>
        </section>

        <Heatmap habits={habits} logs={logs} />
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-slate-500 flex flex-wrap justify-between gap-2">
          <span>Momentum — a local-first habit tracker. Your data stays in your browser.</span>
          <span>Built for WebChamp · sample data preloaded · all client-side</span>
        </div>
      </footer>
    </div>
  );
}
