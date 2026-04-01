const menuItems = [
  { label: "Dashboard", active: true },
  { label: "Analytics", active: false },
  { label: "Shipments", active: false },
  { label: "Settings", active: false },
];

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-white/10 bg-black/40 px-6 py-8 backdrop-blur-xl lg:flex lg:flex-col">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-500 text-sm font-bold text-slate-950 shadow-[0_14px_34px_rgba(56,189,248,0.35)]">
          TA
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">
            Control Center
          </p>
          <h1 className="text-lg font-semibold text-white">Terminal AI</h1>
        </div>
      </div>

      <nav className="mt-10 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm transition ${
              item.active
                ? "bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
            }`}
            type="button"
          >
            <span>{item.label}</span>
            {item.active ? (
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.9)]" />
            ) : null}
          </button>
        ))}
      </nav>

      <div className="mt-auto rounded-[28px] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-transparent p-5">
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">
          AI Monitor
        </p>
        <p className="mt-3 text-2xl font-semibold text-white">99.2%</p>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Predictive routing is operating above target this week.
        </p>
      </div>
    </aside>
  );
}
