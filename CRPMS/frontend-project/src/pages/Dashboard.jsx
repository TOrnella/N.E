import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import { Car, Wrench, ClipboardList, Receipt, FileBarChart, TrendingUp } from "lucide-react";

const tiles = [
  { to: "/cars",     title: "Cars",            desc: "Register cars & drivers",       icon: Car,            key: "cars" },
  { to: "/services", title: "Services",        desc: "Define services & prices",      icon: Wrench,         key: "services" },
  { to: "/records",  title: "Service Records", desc: "Assign services, full CRUD",    icon: ClipboardList,  key: "records" },
  { to: "/payments", title: "Payments",        desc: "Record customer payments",      icon: Receipt,        key: "payments" },
  { to: "/reports",  title: "Daily Report",    desc: "Today's payment overview",      icon: FileBarChart,   key: "reports" },
];

export default function Dashboard() {
  const [stats, setStats] = useState({ cars: 0, services: 0, records: 0, payments: 0, unpaid: 0, todayTotal: 0 });

  useEffect(() => {
    (async () => {
      try {
        const [c, s, r, p, rep] = await Promise.all([
          api.get("/cars"), api.get("/services"), api.get("/records"),
          api.get("/payments"), api.get("/reports/daily"),
        ]);
        setStats({
          cars: c.data.length,
          services: s.data.length,
          records: r.data.length,
          payments: p.data.length,
          unpaid: r.data.filter((x) => x.PaymentStatus !== "Fully Paid").length,
          todayTotal: rep.data.total || 0,
        });
      } catch {}
    })();
  }, []);

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-2xl p-8 md:p-12" style={{backgroundColor:"#171717ff", color:"#fdf6ee"}}>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] font-semibold" style={{color:"rgba(253,246,238,0.6)"}}>SmartPark · Rubavu</p>
            <h1 className="mt-2 font-display text-4xl font-extrabold md:text-5xl" style={{color:"#fdf6ee"}}>Workshop Dashboard</h1>
            <p className="mt-3 max-w-xl" style={{color:"rgba(253,246,238,0.7)"}}>
              Register cars, assign mechanics, track repair services and collect payments — with daily reports a click away.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            <Stat label="Cars"             value={stats.cars} />
            <Stat label="Services"         value={stats.services} />
            <Stat label="Records"          value={stats.records} />
            <Stat label="Open Bills"       value={stats.unpaid}      highlight />
            <Stat label="Payments"         value={stats.payments} />
            <Stat label="Today (Rwf)"      value={stats.todayTotal.toLocaleString()} highlight />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-2xl font-extrabold" style={{color:"#3a3633"}}>Quick navigation</h2>
          <span className="flex items-center gap-1 text-sm font-medium" style={{color:"#3a3633"}}>
            <TrendingUp className="h-4 w-4" style={{color:"#b85c3a"}} /> tap any card
          </span>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map(({ to, title, desc, icon: Icon, key }) => (
            <Link key={to} to={to}
              className="group relative overflow-hidden rounded-xl border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              style={{borderColor:"#f5d4b8"}}>
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl transition-all"
                  style={{backgroundColor:"#3a3633", color:"#fdf6ee"}}
                  onMouseEnter={e=>{ e.currentTarget.style.backgroundColor="#b85c3a"; }}
                  onMouseLeave={e=>{ e.currentTarget.style.backgroundColor="#3a3633"; }}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold" style={{color:"#3a3633"}}>{title}</h3>
                <p className="mt-1 text-sm" style={{color:"#3a3633"}}>{desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest font-semibold" style={{color:"#3a3633"}}>Count</span>
                  <span className="rounded-lg px-3 py-1 text-xs font-bold" style={{backgroundColor:"#f5d4b8", color:"#3a3633"}}>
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
    <div className="rounded-lg px-4 py-3 font-semibold"
      style={highlight
        ? { backgroundColor:"#b85c3a", color:"#fdf6ee" }
        : { backgroundColor:"rgba(253,246,238,0.15)", color:"#fdf6ee" }}>
      <div className="text-[11px] uppercase tracking-widest opacity-70">{label}</div>
      <div className="font-display text-2xl font-extrabold">{value}</div>
    </div>
  );
}