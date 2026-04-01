import { StaggerGroup, StaggerItem } from "./Reveal";

export function Navbar() {
  return (
    <header className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
      <StaggerGroup className="flex-1" staggerChildren={0.1} amount={0.15}>
        <StaggerItem>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/65">
            Logistics Intelligence
          </p>
        </StaggerItem>
        <StaggerItem>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Dashboard Overview
          </h2>
        </StaggerItem>
      </StaggerGroup>

      <div className="flex items-center gap-3">
        <label className="flex min-w-[260px] flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] md:flex-none md:w-[320px]">
          <SearchIcon />
          <input
            type="text"
            placeholder="Search shipments, routes, alerts..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />
        </label>

        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/30 hover:text-white"
        >
          <BellIcon />
          <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-cyan-300" />
        </button>

        <button
          type="button"
          className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left transition hover:border-cyan-400/30"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 via-orange-400 to-pink-500 text-sm font-semibold text-slate-950">
            IK
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-white">Ishika Kapoor</p>
            <p className="text-xs text-slate-400">Operations Lead</p>
          </div>
        </button>
      </div>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 fill-none stroke-current stroke-2"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-none stroke-current stroke-[1.8]"
    >
      <path
        d="M6.8 16.8h10.4c-.8-1-1.2-2.1-1.2-3.4V10a4 4 0 1 0-8 0v3.4c0 1.3-.4 2.4-1.2 3.4Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M10 19a2.4 2.4 0 0 0 4 0" strokeLinecap="round" />
    </svg>
  );
}
