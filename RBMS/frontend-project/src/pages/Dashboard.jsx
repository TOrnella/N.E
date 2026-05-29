import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

const cards = [
  { to:'/rooms',    title:'Rooms',    desc:'Add and view rooms, types & rates.',     icon:'🏨' },
  { to:'/guests',   title:'Guests',   desc:'Register new guests & contact details.', icon:'👤' },
  { to:'/bookings', title:'Bookings', desc:'Create, edit or cancel reservations.',   icon:'📅' },
  { to:'/payments', title:'Payments', desc:'Record and reconcile guest payments.',   icon:'💳' },
  { to:'/reports',  title:'Reports',  desc:'Guest bill & daily booking report.',     icon:'📊' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ rooms: 0, guests: 0, bookings: 0, today: 0 });

  useEffect(() => {
    (async () => {
      try {
        const [r, g, b, daily] = await Promise.all([
          api.get('/rooms'), api.get('/guests'), api.get('/bookings'),
          api.get('/reports/daily'),
        ]);
        setStats({
          rooms: r.data.length, guests: g.data.length,
          bookings: b.data.length, today: daily.data.count,
        });
      } catch {}
    })();
  }, []);

  return (
    <div className="space-y-8">
      <section className="card relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-brand/10 blur-2xl" />
        <div className="relative">
          <div className="text-xs uppercase tracking-widest text-muted">Reception workspace</div>
          <h1 className="font-display text-3xl sm:text-4xl mt-1">Welcome, {user?.username} 👋</h1>
          <p className="mt-2 text-charcoal/70 max-w-xl">
            Here's a quick look at today's operations. Use the cards below to jump into any module.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat label="Rooms" value={stats.rooms} />
        <Stat label="Guests" value={stats.guests} />
        <Stat label="Total bookings" value={stats.bookings} />
        <Stat label="Bookings today" value={stats.today} accent />
      </section>

      <section>
        <h2 className="font-display text-xl mb-3">Quick navigation</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map(c => (
            <Link key={c.to} to={c.to}
              className="group card hover:border-brand/50 hover:-translate-y-0.5 transition-all duration-200">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-brand/10 text-2xl grid place-items-center">{c.icon}</div>
                <div className="flex-1">
                  <div className="font-semibold text-ink group-hover:text-brand">{c.title}</div>
                  <div className="text-sm text-charcoal/70 mt-1">{c.desc}</div>
                </div>
                <div className="text-brand opacity-0 group-hover:opacity-100 transition">→</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, accent }) {
  return (
    <div className={`card ${accent ? 'bg-ink text-cream border-ink' : ''}`}>
      <div className={`text-xs uppercase tracking-widest ${accent ? 'text-cream/60' : 'text-muted'}`}>{label}</div>
      <div className="font-display text-3xl mt-1">{value}</div>
    </div>
  );
}
