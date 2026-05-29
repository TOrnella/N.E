import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import { Car, ParkingSquare, ClipboardList, Receipt, FileBarChart, TrendingUp } from "lucide-react";

const tiles = [
  { to: "/cars", title: "Cars", desc: "Register cars & drivers", icon: Car, key: "cars" },
  { to: "/slots", title: "Parking Slots", desc: "Manage slot availability", icon: ParkingSquare, key: "slots" },
  { to: "/records", title: "Parking Records", desc: "Entries, exits & bills", icon: ClipboardList, key: "records" },
  { to: "/payments", title: "Payments", desc: "All payments collected", icon: Receipt, key: "payments" },
  { to: "/reports", title: "Daily Report", desc: "Today's revenue overview", icon: FileBarChart, key: "reports" },
];

export default function Dashboard() {
  const [stats, setStats] = useState({ cars: 0, slots: 0, records: 0, payments: 0, available: 0, todayTotal: 0 });

  useEffect(() => {
    (async () => {
      try {
        const [c, s, r, p, rep] = await Promise.all([
          api.get("/cars"), api.get("/slots"), api.get("/records"),
          api.get("/payments"), api.get("/reports/daily"),
        ]);
        setStats({
          cars: c.data.length,
          slots: s.data.length,
          available: s.data.filter((x) => x.SlotStatus === "Available").length,
          records: r.data.length,
          payments: p.data.length,
          todayTotal: rep.data.total || 0,
        });
      } catch {}
    })();
  }, []);

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-ink via-graphite to-rust p-8 text-cream shadow-soft md:p-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cream/60">SmartPark · Rubavu</p>
            <h1 className="mt-2 font-display text-4xl font-extrabold md:text-5xl">Operations Dashboard</h1>
            <p className="mt-3 max-w-xl text-cream/70">
              Track slots in real time, register entries & exits, and generate hourly bills automatically (500 Rwf/hour).
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            <Stat label="Cars" value={stats.cars} />
            <Stat label="Slots" value={stats.slots} />
            <Stat label="Available" value={stats.available} highlight />
            <Stat label="Records" value={stats.records} />
            <Stat label="Payments" value={stats.payments} />
            <Stat label="Today (Rwf)" value={stats.todayTotal.toLocaleString()} highlight />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-2xl font-extrabold">Quick navigation</h2>
          <span className="flex items-center gap-1 text-sm text-graphite">
            <TrendingUp className="h-4 w-4 text-rust" /> tap any card
          </span>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map(({ to, title, desc, icon: Icon, key }) => (
            <Link key={to} to={to}
              className="group relative overflow-hidden rounded-2xl border border-ink/5 bg-white/80 p-6 shadow-soft backdrop-blur transition hover:-translate-y-1 hover:shadow-2xl">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-peach/40 blur-2xl transition group-hover:bg-rust/30" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-cream transition group-hover:bg-rust">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold">{title}</h3>
                <p className="mt-1 text-sm text-graphite">{desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-graphite">Open</span>
                  <span className="rounded-full bg-peach px-3 py-1 text-xs font-bold text-ink">
                    {stats[key] ?? 0}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, highlight }) {
  return (
    <div className={`rounded-2xl px-4 py-3 ${highlight ? "bg-cream text-ink" : "bg-cream/10 text-cream"}`}>
      <div className="text-[11px] uppercase tracking-widest opacity-70">{label}</div>
      <div className="font-display text-2xl font-extrabold">{value}</div>
    </div>
  );
}
