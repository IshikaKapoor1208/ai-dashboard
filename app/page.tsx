import { Card } from "@/src/components/ui/Card";
import { Navbar } from "@/src/components/ui/Navbar";
import Reveal, {
  SectionTransition,
  StaggerGroup,
  StaggerItem,
} from "@/src/components/ui/Reveal";
import { Sidebar } from "@/src/components/ui/Sidebar";

export default function Home() {
  const stats = [
    {
      label: "Total Shipments",
      value: "12,480",
      change: "+8.2%",
      tone: "text-emerald-300",
    },
    {
      label: "AI Accuracy",
      value: "98.4%",
      change: "+1.1%",
      tone: "text-cyan-300",
    },
    {
      label: "Active Routes",
      value: "318",
      change: "+14 new",
      tone: "text-violet-300",
    },
    {
      label: "Revenue",
      value: "$842K",
      change: "+12.6%",
      tone: "text-amber-300",
    },
  ];

  const activityPoints = [
    { label: "Mon", value: 42 },
    { label: "Tue", value: 58 },
    { label: "Wed", value: 51 },
    { label: "Thu", value: 76 },
    { label: "Fri", value: 68 },
    { label: "Sat", value: 80 },
    { label: "Sun", value: 72 },
  ];

  const performanceBars = [
    { label: "North", value: 78 },
    { label: "South", value: 61 },
    { label: "East", value: 88 },
    { label: "West", value: 71 },
    { label: "Global", value: 93 },
  ];

  const shipments = [
    { id: "SHP-10241", status: "In Transit", location: "Chicago, IL" },
    { id: "SHP-10238", status: "Delivered", location: "Atlanta, GA" },
    { id: "SHP-10235", status: "Delayed", location: "Phoenix, AZ" },
    { id: "SHP-10231", status: "Processing", location: "Seattle, WA" },
    { id: "SHP-10228", status: "In Transit", location: "Austin, TX" },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.16),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_40%)]" />
      <div className="relative flex min-h-screen">
        <Sidebar />

        <main className="flex-1 px-5 py-5 sm:px-7 lg:px-10">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-white/[0.025] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8">
            <SectionTransition>
              <Reveal>
                <Navbar />
              </Reveal>
            </SectionTransition>

            <SectionTransition className="mt-8">
              <StaggerGroup className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" staggerChildren={0.12}>
                {stats.map((stat) => (
                  <StaggerItem key={stat.label}>
                    <Card>
                      <StaggerGroup staggerChildren={0.08}>
                        <StaggerItem>
                          <p className="text-sm text-slate-400">{stat.label}</p>
                        </StaggerItem>
                        <StaggerItem>
                          <div className="mt-4 flex items-end justify-between gap-3">
                            <p className="font-display text-4xl font-bold tracking-tight text-white">
                              {stat.value}
                            </p>
                            <span
                              className={`rounded-full bg-white/[0.05] px-3 py-1 text-xs font-semibold ${stat.tone}`}
                            >
                              {stat.change}
                            </span>
                          </div>
                        </StaggerItem>
                      </StaggerGroup>
                    </Card>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </SectionTransition>

            <SectionTransition className="mt-8 grid gap-4 xl:grid-cols-[1.4fr_1fr]">
              <Reveal>
                <Card
                  title="Activity Over Time"
                  subtitle="AI-managed shipment volume across the last 7 days"
                  action={
                    <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
                      Live
                    </span>
                  }
                >
                  <div className="flex h-72 items-end gap-3">
                    {activityPoints.map((point) => (
                      <Reveal key={point.label} className="flex flex-1 flex-col justify-end" amount={0.15}>
                        <div className="relative flex-1">
                          <div className="absolute inset-x-0 bottom-0 top-4 rounded-t-[20px] bg-gradient-to-t from-cyan-400/90 via-sky-500/65 to-transparent shadow-[0_20px_40px_rgba(34,211,238,0.16)]" />
                          <div
                            className="absolute inset-x-0 bottom-0 rounded-t-[20px] bg-gradient-to-t from-cyan-300 via-sky-400 to-indigo-400"
                            style={{ height: `${point.value}%` }}
                          />
                        </div>
                        <span className="mt-4 text-center text-xs text-slate-500">
                          {point.label}
                        </span>
                      </Reveal>
                    ))}
                  </div>
                </Card>
              </Reveal>

              <Reveal delay={0.1}>
                <Card title="Regional Performance" subtitle="Route completion score by territory">
                  <StaggerGroup className="space-y-5" staggerChildren={0.08}>
                    {performanceBars.map((bar) => (
                      <StaggerItem key={bar.label}>
                        <div>
                          <div className="mb-2 flex items-center justify-between text-sm">
                            <span className="text-slate-300">{bar.label}</span>
                            <span className="text-slate-500">{bar.value}%</span>
                          </div>
                          <div className="h-3 rounded-full bg-white/[0.05]">
                            <div
                              className="h-3 rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-300"
                              style={{ width: `${bar.value}%` }}
                            />
                          </div>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </Card>
              </Reveal>
            </SectionTransition>

            <SectionTransition className="mt-8 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
              <Reveal>
                <Card title="Recent Shipments" subtitle="Latest status updates from the network">
                  <div className="overflow-hidden rounded-[22px] border border-white/10">
                    <table className="w-full border-separate border-spacing-0 text-left">
                      <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.2em] text-slate-500">
                        <tr>
                          <th className="px-4 py-4 font-medium">ID</th>
                          <th className="px-4 py-4 font-medium">Status</th>
                          <th className="px-4 py-4 font-medium">Location</th>
                        </tr>
                      </thead>
                      <tbody>
                        {shipments.map((shipment) => (
                          <tr key={shipment.id} className="border-t border-white/10 text-sm text-slate-300">
                            <td className="px-4 py-4 font-medium text-white">
                              {shipment.id}
                            </td>
                            <td className="px-4 py-4">
                              <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-cyan-200">
                                {shipment.status}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-slate-400">
                              {shipment.location}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </Reveal>

              <Reveal delay={0.1}>
                <Card
                  title="Route Intelligence"
                  subtitle="Automated insights from the planning engine"
                >
                  <StaggerGroup className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1" staggerChildren={0.12}>
                    <StaggerItem>
                      <div className="rounded-[24px] border border-emerald-400/20 bg-emerald-400/8 p-5">
                        <StaggerGroup staggerChildren={0.08}>
                          <StaggerItem>
                            <p className="text-xs uppercase tracking-[0.22em] text-emerald-300/80">
                              Priority Alert
                            </p>
                          </StaggerItem>
                          <StaggerItem>
                            <p className="mt-3 text-xl font-semibold text-white">
                              3 routes need intervention
                            </p>
                          </StaggerItem>
                          <StaggerItem>
                            <p className="mt-2 text-sm leading-6 text-slate-400">
                              Weather and dock congestion are pushing ETAs beyond target.
                            </p>
                          </StaggerItem>
                        </StaggerGroup>
                      </div>
                    </StaggerItem>

                    <StaggerItem>
                      <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                        <StaggerGroup staggerChildren={0.08}>
                          <StaggerItem>
                            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
                              AI Recommendation
                            </p>
                          </StaggerItem>
                          <StaggerItem>
                            <p className="mt-3 text-xl font-semibold text-white">
                              Rebalance west-coast capacity
                            </p>
                          </StaggerItem>
                          <StaggerItem>
                            <p className="mt-2 text-sm leading-6 text-slate-400">
                              Shift 12% of outbound volume to evening lanes to recover margin.
                            </p>
                          </StaggerItem>
                        </StaggerGroup>
                      </div>
                    </StaggerItem>
                  </StaggerGroup>
                </Card>
              </Reveal>
            </SectionTransition>
          </div>
        </main>
      </div>
    </div>
  );
}
