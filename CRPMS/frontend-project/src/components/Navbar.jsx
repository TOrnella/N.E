import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../api/auth";
import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/",         label: "Dashboard" },
  { to: "/cars",     label: "Cars" },
  { to: "/services", label: "Services" },
  { to: "/records",  label: "Records" },
  { to: "/payments", label: "Payments" },
  { to: "/reports",  label: "Reports" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const handleLogout = async () => { await logout(); nav("/login"); };

  return (
    <header
      className="sticky top-0 z-40"
      style={{ backgroundColor: "#fdf6ee", borderBottom: "1px solid #f5d4b8" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <div
            className="grid h-9 w-9 place-items-center rounded-lg font-display text-sm font-extrabold"
            style={{ backgroundColor: "#3a3633", color: "#fdf6ee" }}
          >
            C
          </div>
          <div className="leading-tight">
            <div className="font-display text-base font-extrabold" style={{ color: "#3a3633" }}>
              SmartPark
            </div>
            <div className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: "#b85c3a" }}>
              CRPMS
            </div>
          </div>
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className="rounded-lg px-3 py-1.5 text-sm font-semibold transition-all"
              style={({ isActive }) =>
                isActive
                  ? { backgroundColor: "#383636ff", color: "#fdf6ee" }
                  : { color: "#3a3633" }
              }
              onMouseEnter={(e) => {
                if (e.currentTarget.style.backgroundColor !== "rgb(58, 54, 51)") {
                  e.currentTarget.style.backgroundColor = "#3a3633";
                  e.currentTarget.style.color = "#fdf6ee";
                }
              }}
              onMouseLeave={(e) => {
                const isActive = e.currentTarget.getAttribute("aria-current") === "page";
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "#3a3633";
                }
              }}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right side */}
        <div className="hidden items-center gap-3 md:flex">
          <span className="text-sm" style={{ color: "#3a3633" }}>
            Hi, <b>{user?.username}</b>
          </span>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition-all"
            style={{ borderColor: "#3a3633", color: "#3a3633", backgroundColor: "transparent" }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#3a3633"; e.currentTarget.style.color = "#fdf6ee"; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#3a3633"; }}
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden rounded-lg p-1"
          style={{ color: "#3a3633" }}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden"
          style={{ backgroundColor: "#fdf6ee", borderTop: "1px solid #f5d4b8" }}
        >
          <div className="flex flex-col gap-1 p-4">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold transition-all"
                style={({ isActive }) =>
                  isActive
                    ? { backgroundColor: "#3a3633", color: "#fdf6ee" }
                    : { color: "#3a3633" }
                }
              >
                {label}
              </NavLink>
            ))}
            <button
              onClick={handleLogout}
              className="btn-ghost mt-2 justify-start"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
