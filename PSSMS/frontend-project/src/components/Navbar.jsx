import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../api/auth";
import { Car, ParkingSquare, Receipt, FileBarChart, ClipboardList, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/cars", label: "Car", icon: Car },
  { to: "/slots", label: "ParkingSlot", icon: ParkingSquare },
  { to: "/records", label: "ParkingRecord", icon: ClipboardList },
  { to: "/payments", label: "Payment", icon: Receipt },
  { to: "/reports", label: "Reports", icon: FileBarChart },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => { await logout(); nav("/login"); };

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-rust to-ink text-cream font-display font-extrabold">
            P
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-extrabold">SmartPark</div>
            <div className="text-[11px] uppercase tracking-widest text-graphite">PSSMS</div>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-ink text-cream"
                    : "text-graphite hover:bg-white/70"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="text-sm text-graphite">Hi, <b className="text-ink">{user?.username}</b></span>
          <button onClick={handleLogout} className="btn-ghost">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-cream md:hidden">
          <div className="flex flex-col gap-1 p-4">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-semibold ${
                    isActive ? "bg-ink text-cream" : "text-graphite hover:bg-white/70"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <button onClick={handleLogout} className="btn-ghost mt-2 justify-start">
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
