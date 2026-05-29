import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

const links = [
  { to: "/", label: "Dashboard", icon: "▦" },
  { to: "/employees", label: "Employees", icon: "👥" },
  { to: "/departments", label: "Departments", icon: "🏢" },
  { to: "/salaries", label: "Salaries", icon: "💰" },
  { to: "/reports", label: "Reports", icon: "📊" },
];

export default function Layout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("epms_user") || "{}");
  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("epms_token");
    localStorage.removeItem("epms_user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-loft-bg/95 backdrop-blur border-b border-loft-line">
        <div className="flex items-center justify-between px-4 md:px-8 h-16">
          <div className="flex items-center gap-4">
            <button
              className="md:hidden btn-ghost px-3 py-1.5"
              onClick={() => setOpen(!open)}
            >
              ☰
            </button>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-loft-accent flex items-center justify-center font-bold text-white text-sm">SP</div>
              <div className="hidden sm:block">
                <div className="font-display font-bold text-loft-text leading-tight text-sm">SmartPark</div>
                <div className="text-[10px] text-loft-muted">EPMS · Payroll</div>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition ${
                    isActive
                      ? "bg-loft-accent/20 text-loft-accent"
                      : "text-loft-muted hover:text-loft-text hover:bg-loft-card"
                  }`
                }
              >
                <span className="text-base">{l.icon}</span>
                <span>{l.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <div className="text-right">
                <div className="text-sm text-loft-text font-medium">{user?.username}</div>
                <div className="text-xs text-loft-muted">{user?.email}</div>
              </div>
              <div className="w-9 h-9 rounded-full bg-loft-accent flex items-center justify-center text-white font-bold text-sm">
                {(user?.username || "U")[0]?.toUpperCase()}
              </div>
            </div>
            <button
              onClick={logout}
              className="btn-ghost px-3 py-1.5 text-xs flex items-center gap-1.5"
            >
              <span>⎋</span> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-loft-line bg-loft-bg/95 backdrop-blur">
            <nav className="p-3 space-y-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                      isActive
                        ? "bg-loft-accent/20 text-loft-accent"
                        : "text-loft-muted hover:text-loft-text hover:bg-loft-card"
                    }`
                  }
                >
                  <span className="text-lg">{l.icon}</span>
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 px-4 md:px-8 py-6">
        <Outlet />
      </main>

      <footer className="border-t border-loft-line px-4 md:px-8 py-4 text-xs text-loft-muted flex flex-col md:flex-row items-center justify-between gap-2">
        <div>© {new Date().getFullYear()} SmartPark Rwanda · Employee Payroll Management System</div>
        <div>Built with MERN · Tailwind · bcrypt</div>
      </footer>
    </div>
  );
}
