// Momentum — habit engine: dates, localStorage store, streaks & stats.
// Browser runtime: Date / Math.random are fine here.

export const pad = (n) => String(n).padStart(2, "0");
export const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const today = () => keyOf(new Date());
export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

// last n days as date objects, oldest -> newest
export function lastDays(n) {
  const out = [];
  const base = new Date();
  for (let i = n - 1; i >= 0; i--) out.push(addDays(base, -i));
  return out;
}

const HKEY = "momentum_habits_v1";
const LKEY = "momentum_logs_v1";
const SEED = "momentum_seeded_v1";

const read = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* */ } };

export const loadHabits = () => read(HKEY, []);
export const saveHabits = (h) => write(HKEY, h);
export const loadLogs = () => read(LKEY, {});
export const saveLogs = (l) => write(LKEY, l);

export const isDone = (logs, hid, dk) => !!(logs[hid] && logs[hid][dk]);
export function toggle(logs, hid, dk) {
  const next = { ...logs, [hid]: { ...(logs[hid] || {}) } };
  if (next[hid][dk]) delete next[hid][dk]; else next[hid][dk] = true;
  return next;
}

// current streak for a habit: consecutive days up to today (today optional) with a log
export function streak(logs, hid) {
  let s = 0;
  const base = new Date();
  // allow today to be unchecked without breaking yesterday's streak
  let start = isDone(logs, hid, keyOf(base)) ? 0 : 1;
  for (let i = start; ; i++) {
    const dk = keyOf(addDays(base, -i));
    if (isDone(logs, hid, dk)) s++; else break;
  }
  return s;
}

export function bestStreak(logs, hid) {
  const days = Object.keys(logs[hid] || {}).sort();
  let best = 0, cur = 0, prev = null;
  for (const dk of days) {
    if (prev && keyOf(addDays(new Date(prev), 1)) === dk) cur++; else cur = 1;
    best = Math.max(best, cur); prev = dk;
  }
  return best;
}

// completion ratio for a given day across all habits
export function dayRatio(habits, logs, dk) {
  if (!habits.length) return 0;
  const done = habits.filter((h) => isDone(logs, h.id, dk)).length;
  return done / habits.length;
}

export function overallStats(habits, logs) {
  const days = lastDays(30).map(keyOf);
  const ratios = days.map((dk) => dayRatio(habits, logs, dk));
  const rate = ratios.reduce((a, b) => a + b, 0) / (ratios.length || 1);
  const totalCheckins = habits.reduce((a, h) => a + Object.keys(logs[h.id] || {}).length, 0);
  // active-day streak: consecutive days with >=1 habit done
  let active = 0; const base = new Date();
  let start = habits.some((h) => isDone(logs, h.id, keyOf(base))) ? 0 : 1;
  for (let i = start; ; i++) {
    const dk = keyOf(addDays(base, -i));
    if (habits.some((h) => isDone(logs, h.id, dk))) active++; else break;
  }
  return { rate, totalCheckins, activeStreak: active };
}

export const uid = () => "h" + Date.now().toString(36) + Math.floor(Math.random() * 1000);

export const PALETTE = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#0ea5e9", "#ec4899", "#8b5cf6", "#14b8a6"];

// Seed sample habits + ~100 days of partial history on first run (demo data; clearable).
export function seedIfEmpty() {
  if (localStorage.getItem(SEED)) return;
  const habits = [
    { id: "seed1", name: "Read 20 minutes", emoji: "📚", color: PALETTE[0] },
    { id: "seed2", name: "Exercise", emoji: "🏃", color: PALETTE[1] },
    { id: "seed3", name: "Drink 2L water", emoji: "💧", color: PALETTE[4] },
    { id: "seed4", name: "Sleep by 11pm", emoji: "🌙", color: PALETTE[5] },
  ];
  const logs = {};
  const probs = { seed1: 0.7, seed2: 0.55, seed3: 0.8, seed4: 0.6 };
  for (const h of habits) {
    logs[h.id] = {};
    for (let i = 0; i < 100; i++) {
      const dk = keyOf(addDays(new Date(), -i));
      const boost = i < 10 ? 0.15 : 0; // recent days a bit fuller
      if (Math.random() < probs[h.id] + boost) logs[h.id][dk] = true;
    }
  }
  saveHabits(habits); saveLogs(logs);
  localStorage.setItem(SEED, "1");
}
