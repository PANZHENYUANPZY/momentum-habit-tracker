import { lastDays, dayRatio, keyOf } from "../lib.js";

const WEEKS = 17;
const bucket = (r) =>
  r === 0 ? "#f1f5f9"
  : r <= 0.25 ? "#bbf7d0"
  : r <= 0.5 ? "#86efac"
  : r <= 0.75 ? "#22c55e"
  : "#15803d";

export default function Heatmap({ habits, logs }) {
  const days = lastDays(WEEKS * 7);
  // group into week-columns indexed by weekday (0=Sun..6=Sat)
  const cols = [];
  let col = new Array(7).fill(null);
  days.forEach((d, i) => {
    col[d.getDay()] = d;
    if (d.getDay() === 6 || i === days.length - 1) { cols.push(col); col = new Array(7).fill(null); }
  });

  // month labels per column (show when month changes)
  const monthLabels = cols.map((c) => {
    const first = c.find(Boolean);
    return first ? first.toLocaleDateString("en-US", { month: "short" }) : "";
  });

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold">Consistency</h2>
        <span className="text-xs text-slate-400">last {WEEKS} weeks · daily completion</span>
      </div>
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className="flex gap-[3px] ml-7 mb-1">
            {cols.map((c, i) => (
              <div key={i} className="w-[14px] text-[9px] text-slate-400">
                {monthLabels[i] !== monthLabels[i - 1] ? monthLabels[i] : ""}
              </div>
            ))}
          </div>
          <div className="flex">
            <div className="flex flex-col gap-[3px] mr-1 text-[9px] text-slate-400 justify-around pr-1">
              <span>Mon</span><span>Wed</span><span>Fri</span>
            </div>
            <div className="flex gap-[3px]">
              {cols.map((c, i) => (
                <div key={i} className="flex flex-col gap-[3px]">
                  {Array.from({ length: 7 }).map((_, wd) => {
                    const d = c[wd];
                    if (!d) return <div key={wd} className="w-[14px] h-[14px]" />;
                    const r = dayRatio(habits, logs, keyOf(d));
                    return <div key={wd} title={`${keyOf(d)} · ${Math.round(r * 100)}%`}
                      className="w-[14px] h-[14px] rounded-[3px]" style={{ background: bucket(r) }} />;
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1.5 justify-end mt-3 text-[11px] text-slate-400">
        Less
        {["#f1f5f9", "#bbf7d0", "#86efac", "#22c55e", "#15803d"].map((c) => (
          <span key={c} className="w-[12px] h-[12px] rounded-[3px] inline-block" style={{ background: c }} />
        ))}
        More
      </div>
    </section>
  );
}
