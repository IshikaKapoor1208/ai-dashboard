import { Card } from "@/src/components/ui/Card";
import { Navbar } from "@/src/components/ui/Navbar";
import { Sidebar } from "@/src/components/ui/Sidebar";

export default function DashboardPage() {
  const stats = [
    { label: "Total Shipments", value: "12,480", change: "+8.2%", tone: "text-emerald-300" },
    { label: "AI Accuracy", value: "98.4%", change: "+1.1%", tone: "text-cyan-300" },
    { label: "Active Routes", value: "318", change: "+14 new", tone: "text-violet-300" },
    { label: "Revenue", value: "$842K", change: "+12.6%", tone: "text-amber-300" },
  ];

  const linePoints = [42, 54, 47, 61, 68, 63, 76, 72, 88, 84, 92, 96];

  const regionBars = [
    { label: "North", value: 78 },
    { label: "South", value: 61 },
    { label: "East", value: 88 },
    { label: "West", value: 71 },
    { label: "Global", value: 93 },
  ];

  const shipments = [
    { id: "SHP-10241", status: "In Transit", location: "Chicago, IL", eta: "2h" },
    { id: "SHP-10238", status: "Delivered", location: "Atlanta, GA", eta: "Completed" },
    { id: "SHP-10235", status: "Delayed", location: "Phoenix, AZ", eta: "5h" },
    { id: "SHP-10231", status: "Processing", location: "Seattle, WA", eta: "3h" },
    { id: "SHP-10228", status: "In Transit", location: "Austin, TX", eta: "4h" },
  ];

  const maxPoint = Math.max(...linePoints);
  const minPoint = Math.min(...linePoints);
  const pointRange = Math.max(maxPoint - minPoint, 1);

  const chartPoints = linePoints
    .map((value, index) => {
      const x = (index / (linePoints.length - 1)) * 100;
      const y = 100 - ((value - minPoint) / pointRange) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.14),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_40%)]" />

      <div className="relative flex min-h-screen">
        <Sidebar />

        <main className="flex-1 px-5 py-5 sm:px-7 lg:px-10">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-white/[0.025] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8">
            <Navbar />

            <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <Card key={stat.label}>
                  <p className="text-sm text-slate-400">{stat.label}</p>
                  <div className="mt-4 flex items-end justify-between gap-3">
                    <p className="font-display text-4xl font-bold tracking-tight text-white">{stat.value}</p>
                    <span className={`rounded-full bg-white/[0.05] px-3 py-1 text-xs font-semibold ${stat.tone}`}>
                      {stat.change}
                    </span>
                  </div>
                </Card>
              ))}
            </section>

            <section className="mt-8 grid gap-4 xl:grid-cols-[1.4fr_1fr]">
              <Card
                title="Shipment Trend"
                subtitle="Line chart of AI-managed volume across the last 12 intervals"
              >
                <div className="h-72 rounded-[20px] border border-white/10 bg-white/[0.02] p-4">
                  <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none" aria-label="Shipment trend line chart">
                    <defs>
                      <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="100%" stopColor="#60a5fa" />
                      </linearGradient>
                    </defs>
                    <polyline
                      fill="none"
                      stroke="url(#lineGradient)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={chartPoints}
                    />
                    {linePoints.map((value, index) => {
                      const x = (index / (linePoints.length - 1)) * 100;
                      const y = 100 - ((value - minPoint) / pointRange) * 100;
                      return <circle key={`${value}-${index}`} cx={x} cy={y} r="1.2" fill="#67e8f9" />;
                    })}
                  </svg>
                </div>
              </Card>

              <Card
                title="Regional Throughput"
                subtitle="Bar chart by territory"
              >
                <div className="space-y-5">
                  {regionBars.map((bar) => (
                    <div key={bar.label}>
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
                  ))}
                </div>
              </Card>
            </section>

            <section className="mt-8">
              <Card title="Recent Shipments" subtitle="Latest status updates from the network">
                <div className="overflow-hidden rounded-[22px] border border-white/10">
                  <table className="w-full border-separate border-spacing-0 text-left">
                    <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.2em] text-slate-500">
                      <tr>
                        <th className="px-4 py-4 font-medium">ID</th>
                        <th className="px-4 py-4 font-medium">Status</th>
                        <th className="px-4 py-4 font-medium">Location</th>
                        <th className="px-4 py-4 font-medium">ETA</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shipments.map((shipment) => (
                        <tr key={shipment.id} className="border-t border-white/10 text-sm text-slate-300">
                          <td className="px-4 py-4 font-medium text-white">{shipment.id}</td>
                          <td className="px-4 py-4">
                            <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-cyan-200">{shipment.status}</span>
                          </td>
                          <td className="px-4 py-4 text-slate-400">{shipment.location}</td>
                          <td className="px-4 py-4 text-slate-400">{shipment.eta}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
