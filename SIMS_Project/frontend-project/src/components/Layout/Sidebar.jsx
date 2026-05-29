import { NavLink } from 'react-router-dom';
import { FiBox, FiArrowDown, FiArrowUp, FiPieChart, FiLogOut, FiGrid } from 'react-icons/fi';

const navItems = [
  { to: '/dashboard', icon: FiGrid, label: 'Dashboard' },
  { to: '/spare-parts', icon: FiBox, label: 'Spare Parts' },
  { to: '/stock-in', icon: FiArrowDown, label: 'Stock In' },
  { to: '/stock-out', icon: FiArrowUp, label: 'Stock Out' },
  { to: '/reports', icon: FiPieChart, label: 'Reports' },
];

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-peach shadow-sm">
      <div className="flex items-center justify-between px-8 py-3">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-rust rounded-xl flex items-center justify-center">
              <FiBox className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-ink tracking-tight leading-tight">SIMS</h1>
              <p className="text-sm text-graphite/60 -mt-0.5 leading-tight">Inventory Manager</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {navItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon className="text-lg flex-shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-5">
          {user && (
            <div className="flex items-center gap-3 pr-5 border-r border-peach">
              <div className="w-10 h-10 bg-rust rounded-full flex items-center justify-center text-white text-sm font-semibold">
                {user?.fullName ? user.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'U'}
              </div>
              <div className="leading-tight">
                <p className="font-semibold text-ink text-base leading-tight">{user?.fullName || 'User'}</p>
                <p className="text-sm text-graphite/60 capitalize">{user?.role || 'User'}</p>
              </div>
            </div>
          )}
          <button
            onClick={onLogout}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-base text-graphite/70 hover:text-rust hover:bg-rust-light transition-all font-medium"
          >
            <FiLogOut className="text-lg" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
