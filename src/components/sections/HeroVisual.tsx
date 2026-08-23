const bars = [38, 52, 44, 61, 58, 72, 66, 84];

export function HeroVisual() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-sm bg-gold-500/10 blur-2xl" />

      <div className="relative rounded-sm border border-white/10 bg-navy-900/60 p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-gray-400">
            Management Dashboard
          </span>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            ["Revenue", "$1.24M", "+8.2%"],
            ["Margin", "32.6%", "+1.4pt"],
            ["Variance", "-2.1%", "vs Budget"],
          ].map(([label, value, sub]) => (
            <div
              key={label}
              className="rounded-sm border border-white/10 bg-white/5 p-3"
            >
              <p className="text-[10px] uppercase tracking-wide text-gray-400">
                {label}
              </p>
              <p className="mt-1 text-base font-semibold text-white">
                {value}
              </p>
              <p className="mt-0.5 text-[10px] text-gold-400">{sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex h-36 items-end gap-2 border-b border-white/10 pb-0">
          {bars.map((h, i) => (
            <div key={i} className="flex-1">
              <div
                className="rounded-t-sm bg-gradient-to-t from-navy-600 to-gold-500/80"
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between text-[10px] text-gray-500">
          <span>Q1</span>
          <span>Q2</span>
          <span>Q3</span>
          <span>Q4 (Fcst)</span>
        </div>
      </div>
    </div>
  );
}
