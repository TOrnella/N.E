import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/spareparts", label: "Spare Parts" },
  { to: "/stockin", label: "Stock In" },
  { to: "/stockout", label: "Stock Out" },
  { to: "/reports", label: "Reports" },
];

export default function Navbar() {
  const { logout } = useAuth();

  return (
    <header className="glass-panel rounded-[24px] px-4 py-4 sm:px-5">
      <div className="navbar-shell">
        <div className="navbar-left">
          <div className="brand-mark">SP</div>
          <div>
            <h1 className="navbar-title text-[#000000]">SmartPark</h1>
            <p className="navbar-subtitle">Inventory Management System</p>
          </div>
        </div>

        <div className="navbar-right">
          <nav className="navbar-links">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `nav-pill ${isActive ? "active" : ""}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <button onClick={logout} className="btn-danger shrink-0 px-4">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
