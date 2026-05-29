import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const icons = {
  employees: (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  departments: (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18"/>
      <path d="M3 7v14"/>
      <path d="M21 7v14"/>
      <path d="M3 7l9-5 9 5"/>
      <path d="M7 11h2"/>
      <path d="M15 11h2"/>
      <path d="M7 15h2"/>
      <path d="M15 15h2"/>
    </svg>
  ),
  payrolls: (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="12" rx="2"/>
      <circle cx="12" cy="12" r="3"/>
      <path d="M2 10h2"/>
      <path d="M20 10h2"/>
    </svg>
  ),
  reports: (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18"/>
      <path d="M7 16l4-8 4 4 4-6"/>
    </svg>
  ),
};

const QuickCard = ({ to, label, value, hint, icon, accent }) => {
  const nav = useNavigate();
  return (
    <button
      onClick={() => nav(to)}
      className="group text-left card hover:border-loft-accent transition relative overflow-hidden"
    >
      <div
        className="absolute -right-10 -top-10 w-40 h-40 rounded-full opacity-20 group-hover:opacity-40 transition"
        style={{ background: accent }}
      />
      <div className="text-black group-hover:text-loft-accent transition-colors mb-3">
        {icon}
      </div>
      <div className="text-sm text-loft-muted">{label}</div>
      <div className="mt-1 font-display text-4xl font-extrabold text-loft-text">{value}</div>
      <div className="mt-2 text-xs text-loft-muted">{hint}</div>
      <div className="mt-4 inline-flex items-center gap-2 text-loft-accent text-sm font-semibold">
        Open <span className="transition group-hover:translate-x-1">→</span>
      </div>
    </button>
  );
};

export default function Dashboard() {
  const [stats, setStats] = useState({ employees:0, departments:0, salaries:0, totalNet:0 });

  useEffect(() => {
    (async () => {
      try {
        const [e, d, s] = await Promise.all([
          api.get("/employees"), api.get("/departments"), api.get("/salaries"),
        ]);
        const totalNet = s.data.reduce((a, x) => a + (x.netSalary || 0), 0);
        setStats({ employees: e.data.length, departments: d.data.length, salaries: s.data.length, totalNet });
      } catch {}
    })();
  }, []);

  return (
    <div className="space-y-8">
      <section className="card relative overflow-hidden">
        <div className="absolute inset-0 opacity-20"
          style={{ background:"radial-gradient(600px 250px at 90% 10%, rgba(184,92,58,0.25), transparent)" }} />
        <div className="relative">
          <div className="text-xs uppercase tracking-widest text-loft-accent font-semibold">Overview</div>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold mt-1">Welcome to the SmartPark Payroll Center</h1>
          <p className="text-loft-muted mt-2 max-w-2xl">
            Manage employees, departments and monthly payroll — all in one elegant workspace.
            Tap any card below to jump into a section.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <QuickCard to="/employees"   label="Employees"   value={stats.employees}   hint="Add & view all staff"  icon={icons.employees}   accent="#b85c3a" />
        <QuickCard to="/departments" label="Departments" value={stats.departments} hint="Create departments"     icon={icons.departments} accent="#b85c3a" />
        <QuickCard to="/salaries"    label="Payrolls"    value={stats.salaries}    hint="Manage monthly pay"     icon={icons.payrolls}    accent="#b85c3a" />
        <QuickCard to="/reports"     label="Net total"   value={`RWF ${stats.totalNet.toLocaleString()}`} hint="Monthly reports" icon={icons.reports} accent="#b85c3a" />
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { title: "Employee Management", desc: "Register, update, and manage all staff records in one place with detailed profiles." },
          { title: "Department Oversight", desc: "Define departments with custom gross salary and deduction structures." },
          { title: "Payroll Automation", desc: "Generate monthly payroll automatically with accurate net salary calculations." },
          { title: "Insightful Reports", desc: "View and print monthly payroll reports with department-wise breakdowns." },
        ].map(({ title, desc }) => (
          <div key={title} className="card !p-4 space-y-2">
            <h3 className="font-display font-semibold text-sm text-loft-text">{title}</h3>
            <p className="text-xs text-loft-muted leading-relaxed">{desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
