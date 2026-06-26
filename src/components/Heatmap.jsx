import { lastDays, dayRatio, keyOf } from "../lib.js";

const WEEKS = 20;
const bucket = (r) =>
  r === 0 ? "#ece3d8"
  : r <= 0.25 ? "#dcfce7"
  : r <= 0.5 ? "#86efac"
  : r <= 0.75 ? "#22c55e"
  : "#15803d";

export default function Heatmap({ habits, logs }) {
  const days = lastDays(WEEKS * 7);
  const cols = [];
  let col = new Array(7).fill(null);
  days.forEach((d, i) => { col[d.getDay()] = d; if (d.getDay() === 6 || i === days.length - 1) { cols.push(col); col = new Array(7).fill(null); } });
  const monthLabels = cols.map((c) => { const f = c.find(Boolean); return f ? f.toLocaleDateString("en-US", { month: "short" }) : ""; });

  return (
    <section className="bg-card rounded-4xl border border-line p-6 sm:p-8">
      <div className="flex items-baseline justify-between mb-5">
        <h2 className="font-display text-2xl">Consistency</h2>
        <span className="text-xs text-mute">last {WEEKS} weeks</span>
      </div>
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className="flex gap-[3px] ml-8 mb-1.5">{cols.map((c, i) => <div key={i} className="w-[15px] text-[9px] text-mute">{monthLabels[i] !== monthLabels[i - 1] ? monthLabels[i] : ""}</div>)}</div>
          <div className="flex">
            <div className="flex flex-col gap-[3px] mr-2 text-[9px] text-mute justify-around pr-1 py-1"><span>Mon</span><span>Wed</span><span>Fri</span></div>
            <div className="flex gap-[3px]">{cols.map((c, i) => (
              <div key={i} className="flex flex-col gap-[3px]">{Array.from({ length: 7 }).map((_, wd) => {
                const d = c[wd];
                if (!d) return <div key={wd} className="w-[15px] h-[15px]" />;
                const r = dayRatio(habits, logs, keyOf(d));
                return <div key={wd} title={`${keyOf(d)} · ${Math.round(r * 100)}%`} className="w-[15px] h-[15px] rounded-[4px] hover:ring-2 hover:ring-ink/20" style={{ background: bucket(r) }} />;
              })}</div>
            ))}</div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1.5 justify-end mt-4 text-[11px] text-mute">Less{["#ece3d8", "#dcfce7", "#86efac", "#22c55e", "#15803d"].map((c) => <span key={c} className="w-[13px] h-[13px] rounded-[4px] inline-block" style={{ background: c }} />)}More</div>
    </section>
  );
}
