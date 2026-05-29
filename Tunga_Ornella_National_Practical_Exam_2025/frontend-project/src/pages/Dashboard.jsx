import Navbar from "../components/Navbar";

const stats = [
  { label: "Total Spare Parts", value: "120", detail: "Tracked items across core maintenance categories", accent: "text-[#c5612f]" },
  { label: "Stock In", value: "80", detail: "Recent incoming movements captured this cycle", accent: "text-[#0f766e]" },
  { label: "Stock Out", value: "40", detail: "Outgoing issues recorded for service operations", accent: "text-[#8e3d17]" },
];

const activity = [
  { title: "Inventory health", value: "Stable", note: "Most categories are within expected supply levels." },
  { title: "Fastest moving items", value: "Filters, brake pads", note: "High-turn parts deserve closer reorder monitoring." },
  { title: "Reporting cadence", value: "Daily", note: "Management-ready snapshots are available anytime." },
];

export default function Dashboard() {
  return (
    <div className="app-shell">
      <div className="page-container">
        <Navbar />

        <section className="mt-5 glass-panel rounded-[32px] p-6 sm:p-8">
          <div className="page-hero">
            <div>
              <span className="kicker !bg-[#f7dbc7] !text-[#8e3d17] !border-[#efc5a8]">Overview</span>
              <h2 className="page-title mt-4">Inventory dashboard with a cleaner command view</h2>
              <p className="page-subtitle">
                Track stock health, recent movement, and reporting readiness from a polished workspace designed
                for confident daily operations.
              </p>
            </div>

            <div className="rounded-[26px] border border-[#efc5a8] bg-[#fff6ef] p-5 text-sm text-[#6f6559] shadow-sm">
              <p className="font-semibold text-[#1d1b19]">Today&apos;s focus</p>
              <p className="mt-2 max-w-xs">Review fast-moving parts, confirm new entries, and keep outgoing records aligned.</p>
            </div>
          </div>

          <div className="stats-grid mt-8">
            {stats.map((item, index) => (
              <article key={item.label} className={`stat-card glass-panel delay-${index + 1} rounded-[28px]`}>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6f6559]">{item.label}</p>
                <p className={`stat-value ${item.accent}`}>{item.value}</p>
                <p className="mt-3 text-sm leading-6 text-[#6f6559]">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="dashboard-band mt-5">
          <article className="surface-card glass-panel delay-2">
            <div className="page-hero !mb-4">
              <div>
                <h3 className="text-2xl font-bold text-[#1d1b19]">Operational pulse</h3>
                <p className="page-subtitle !mt-2">A quick read on how the system is performing at a glance.</p>
              </div>
              <span className="muted-chip">Live workspace</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[24px] bg-[#fff8f2] p-5">
                <p className="text-sm uppercase tracking-[0.14em] text-[#6f6559]">Availability</p>
                <p className="mt-3 text-3xl font-bold text-[#1d1b19]">94%</p>
              </div>
              <div className="rounded-[24px] bg-[#f4fbfa] p-5">
                <p className="text-sm uppercase tracking-[0.14em] text-[#6f6559]">Accuracy</p>
                <p className="mt-3 text-3xl font-bold text-[#0f766e]">98%</p>
              </div>
              <div className="rounded-[24px] bg-[#fff3ea] p-5">
                <p className="text-sm uppercase tracking-[0.14em] text-[#6f6559]">Readiness</p>
                <p className="mt-3 text-3xl font-bold text-[#c5612f]">High</p>
              </div>
            </div>
          </article>

          <article className="surface-card glass-panel delay-3">
            <h3 className="text-2xl font-bold text-[#1d1b19]">Key signals</h3>
            <div className="mt-5">
              {activity.map((item) => (
                <div key={item.title} className="inline-stat">
                  <div>
                    <p className="font-semibold text-[#1d1b19]">{item.title}</p>
                    <p className="mt-1 text-sm text-[#6f6559]">{item.note}</p>
                  </div>
                  <span className="muted-chip shrink-0">{item.value}</span>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}
