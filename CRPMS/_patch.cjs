const fs = require('fs');
const p = (file, content) => { fs.writeFileSync(file, content, 'utf8'); console.log('wrote', file); };

// ── tailwind.config.js ──
p('frontend-project/tailwind.config.js', `/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        graphite: "#3a3633",
        rust:     "#b85c3a",
        ember:    "#d97a4a",
        peach:    "#f5d4b8",
        cream:    "#fdf6ee",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        body:    ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
`);

// ── index.css ──
p('frontend-project/src/index.css', `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html { -webkit-font-smoothing: antialiased; }
  body { background-color: #fdf6ee; min-height: 100vh; color: #3a3633; }
  h1,h2,h3,h4,h5,h6 {
    font-family: "Plus Jakarta Sans",system-ui,sans-serif;
    letter-spacing:-0.02em;
    color:#3a3633;
  }
}

@layer components {
  .btn-primary {
    @apply inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all active:scale-[.98] disabled:opacity-50 disabled:cursor-not-allowed;
    background-color:#b85c3a; color:#fdf6ee;
  }
  .btn-primary:hover { background-color:#a34e2f; }
  .btn-dark {
    @apply inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all active:scale-[.98] disabled:opacity-50 disabled:cursor-not-allowed;
    background-color:#3a3633; color:#fdf6ee;
  }
  .btn-dark:hover { background-color:#2a2724; }
  .btn-ghost {
    @apply inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-all disabled:opacity-50;
    border-color:#3a3633; color:#3a3633; background:transparent;
  }
  .btn-ghost:hover { background-color:#3a3633; color:#fdf6ee; }
  .input {
    @apply w-full rounded-lg border bg-white px-4 py-2.5 text-sm outline-none transition-all;
    border-color:#f5d4b8; color:#3a3633;
  }
  .input::placeholder { color:rgba(58,54,51,0.4); }
  .input:focus { border-color:#d97a4a; box-shadow:0 0 0 3px rgba(217,122,74,0.15); }
  .input:invalid:not(:placeholder-shown) { border-color:#ef4444; }
  .input-error { border-color:#ef4444 !important; }
  .card { @apply rounded-xl border bg-white p-6 shadow-sm transition-all hover:shadow-md; border-color:#f5d4b8; }
  .label { @apply mb-1.5 block text-sm font-semibold; color:#3a3633; }
  .error-text { @apply mt-1 text-xs font-medium; color:#b85c3a; }
  .success-text { @apply mt-1 text-xs font-medium; color:#16a34a; }
  .table-th { @apply px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider; background-color:#3a3633; color:#fdf6ee; }
  .table-td { @apply px-4 py-3 text-sm; color:#3a3633; }
  .chip { @apply inline-flex items-center rounded-full px-3 py-1 text-xs font-bold; }
  .alert { @apply rounded-lg border px-4 py-3 text-sm font-medium; }
  .alert-error { background-color:rgba(184,92,58,0.08); color:#b85c3a; border-color:rgba(184,92,58,0.25); }
  .alert-success { background-color:rgba(22,163,74,0.08); color:#15803d; border-color:rgba(22,163,74,0.2); }
  .alert-info { background-color:rgba(217,122,74,0.08); color:#3a3633; border-color:rgba(217,122,74,0.25); }
}
`);

// ── Navbar.jsx ──
const navbar = [];
navbar.push('import { NavLink, useNavigate } from "react-router-dom";');
navbar.push('import { useAuth } from "../api/auth";');
navbar.push('import { LogOut, Menu, X } from "lucide-react";');
navbar.push('import { useState } from "react";');
navbar.push('');
navbar.push('const links = [');
navbar.push('  { to: "/",         label: "Dashboard" },');
navbar.push('  { to: "/cars",     label: "Cars" },');
navbar.push('  { to: "/services", label: "Services" },');
navbar.push('  { to: "/records",  label: "Records" },');
navbar.push('  { to: "/payments", label: "Payments" },');
navbar.push('  { to: "/reports",  label: "Reports" },');
navbar.push('];');
navbar.push('');
navbar.push('export default function Navbar() {');
navbar.push('  const { user, logout } = useAuth();');
navbar.push('  const nav = useNavigate();');
navbar.push('  const [open, setOpen] = useState(false);');
navbar.push('  const handleLogout = async () => { await logout(); nav("/login"); };');
navbar.push('  return (');
navbar.push('    <header className="sticky top-0 z-40" style={{ backgroundColor:"#fdf6ee", borderBottom:"1px solid #f5d4b8" }}>');
navbar.push('      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">');
navbar.push('        <NavLink to="/" className="flex items-center gap-2">');
navbar.push('          <div className="grid h-9 w-9 place-items-center rounded-lg font-display text-sm font-extrabold" style={{ backgroundColor:"#3a3633", color:"#fdf6ee" }}>C</div>');
navbar.push('          <div className="leading-tight">');
navbar.push('            <div className="font-display text-base font-extrabold" style={{ color:"#3a3633" }}>SmartPark</div>');
navbar.push('            <div className="text-[10px] uppercase tracking-widest font-semibold" style={{ color:"#b85c3a" }}>CRPMS</div>');
navbar.push('          </div>');
navbar.push('        </NavLink>');
navbar.push('        <nav className="hidden items-center gap-1 md:flex">');
navbar.push('          {links.map(({ to, label }) => (');
navbar.push('            <NavLink key={to} to={to} end={to === "/"}');
navbar.push('              className="rounded-lg px-3 py-1.5 text-sm font-semibold transition-all"');
navbar.push('              style={({ isActive }) => isActive ? { backgroundColor:"#3a3633", color:"#fdf6ee" } : { color:"#3a3633" }}');
navbar.push('              onMouseEnter={e => { if(e.currentTarget.getAttribute("aria-current")!=="page"){ e.currentTarget.style.backgroundColor="#3a3633"; e.currentTarget.style.color="#fdf6ee"; }}}');
navbar.push('              onMouseLeave={e => { if(e.currentTarget.getAttribute("aria-current")!=="page"){ e.currentTarget.style.backgroundColor="transparent"; e.currentTarget.style.color="#3a3633"; }}}');
navbar.push('            >{label}</NavLink>');
navbar.push('          ))}');
navbar.push('        </nav>');
navbar.push('        <div className="hidden items-center gap-3 md:flex">');
navbar.push('          <span className="text-sm" style={{ color:"#3a3633" }}>Hi, <b>{user?.username}</b></span>');
navbar.push('          <button onClick={handleLogout}');
navbar.push('            className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition-all"');
navbar.push('            style={{ borderColor:"#3a3633", color:"#3a3633", backgroundColor:"transparent" }}');
navbar.push('            onMouseEnter={e=>{ e.currentTarget.style.backgroundColor="#3a3633"; e.currentTarget.style.color="#fdf6ee"; }}');
navbar.push('            onMouseLeave={e=>{ e.currentTarget.style.backgroundColor="transparent"; e.currentTarget.style.color="#3a3633"; }}');
navbar.push('          ><LogOut className="h-4 w-4" /> Logout</button>');
navbar.push('        </div>');
navbar.push('        <button className="md:hidden rounded-lg p-1" style={{ color:"#3a3633" }} onClick={() => setOpen(!open)} aria-label="Menu">');
navbar.push('          {open ? <X size={22} /> : <Menu size={22} />}');
navbar.push('        </button>');
navbar.push('      </div>');
navbar.push('      {open && (');
navbar.push('        <div className="md:hidden" style={{ backgroundColor:"#fdf6ee", borderTop:"1px solid #f5d4b8" }}>');
navbar.push('          <div className="flex flex-col gap-1 p-4">');
navbar.push('            {links.map(({ to, label }) => (');
navbar.push('              <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}');
navbar.push('                className="rounded-lg px-3 py-2 text-sm font-semibold transition-all"');
navbar.push('                style={({ isActive }) => isActive ? { backgroundColor:"#3a3633", color:"#fdf6ee" } : { color:"#3a3633" }}');
navbar.push('              >{label}</NavLink>');
navbar.push('            ))}');
navbar.push('            <button onClick={handleLogout} className="btn-ghost mt-2 justify-start"><LogOut className="h-4 w-4" /> Logout</button>');
navbar.push('          </div>');
navbar.push('        </div>');
navbar.push('      )}');
navbar.push('    </header>');
navbar.push('  );');
navbar.push('}');
p('frontend-project/src/components/Navbar.jsx', navbar.join('\n'));
