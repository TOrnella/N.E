import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const nav = [
  { to: '/',         label: 'Dashboard' },
  { to: '/rooms',    label: 'Rooms' },
  { to: '/guests',   label: 'Guests' },
  { to: '/bookings', label: 'Bookings' },
  { to: '/payments', label: 'Payments' },
  { to: '/reports',  label: 'Reports' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-muted/20">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-brand grid place-items-center text-white font-bold">H</div>
            <div>
              <div className="font-display text-lg leading-none">HotelPro Rwanda</div>
              <div className="text-[11px] uppercase tracking-widest text-muted">Room Booking · Kigali</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            {nav.map(n => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition ${
                    isActive ? 'bg-brand/10 text-brand' : 'text-charcoal hover:bg-cream'
                  }`}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="text-sm text-charcoal hidden sm:inline">Hi, <b>{user?.username}</b></span>
            <button onClick={handleLogout} className="btn-ghost">Logout</button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-muted/20 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-charcoal/70">
          <div>© {new Date().getFullYear()} HotelPro Rwanda Ltd · Kigali City</div>
          <div>Room Booking Management System · v1.0</div>
        </div>
      </footer>
    </div>
  );
}
