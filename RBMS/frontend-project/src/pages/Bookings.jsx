import { useEffect, useState } from 'react';
import api from '../api/client';

const today = new Date().toISOString().slice(0, 10);

export default function Bookings() {
  const [list, setList] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [guests, setGuests] = useState([]);
  const [form, setForm] = useState({ guest:'', room:'', checkInDate: today, checkOutDate:'' });
  const [err, setErr] = useState('');

  const load = async () => {
    const [b, r, g] = await Promise.all([api.get('/bookings'), api.get('/rooms'), api.get('/guests')]);
    setList(b.data); setRooms(r.data); setGuests(g.data);
  };
  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault(); setErr('');
    if (form.checkOutDate <= form.checkInDate) return setErr('Check-out must be after check-in.');
    try {
      await api.post('/bookings', form);
      setForm({ guest:'', room:'', checkInDate: today, checkOutDate:'' });
      load();
    } catch (e) { setErr(e.response?.data?.message || 'Failed'); }
  };

  const remove = async (id) => {
    if (!confirm('Delete this booking?')) return;
    await api.delete(`/bookings/${id}`); load();
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <form onSubmit={add} className="card lg:col-span-1 space-y-3">
        <h2 className="font-display text-xl">New booking</h2>
        <div><label className="label">Guest</label>
          <select className="input" value={form.guest} onChange={e=>setForm({...form, guest:e.target.value})} required>
            <option value="">— select —</option>
            {guests.map(g=><option key={g._id} value={g._id}>{g.fullName}</option>)}
          </select></div>
        <div><label className="label">Room</label>
          <select className="input" value={form.room} onChange={e=>setForm({...form, room:e.target.value})} required>
            <option value="">— select —</option>
            {rooms.map(r=><option key={r._id} value={r._id}>#{r.roomNumber} · {r.roomType} · {r.pricePerNight} RWF</option>)}
          </select></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Check-in</label>
            <input className="input" type="date" min={today} value={form.checkInDate} onChange={e=>setForm({...form, checkInDate:e.target.value})} required/></div>
          <div><label className="label">Check-out</label>
            <input className="input" type="date" min={form.checkInDate || today} value={form.checkOutDate} onChange={e=>setForm({...form, checkOutDate:e.target.value})} required/></div>
        </div>
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button className="btn-primary w-full">Create booking</button>
      </form>

      <div className="card lg:col-span-2">
        <h2 className="font-display text-xl mb-4">Bookings</h2>
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Guest</th><th>Room</th><th>Dates</th><th>Nights</th><th>Total</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {list.map(b=>(
                <tr key={b._id}>
                  <td className="font-medium">{b.guest?.fullName}</td>
                  <td>#{b.room?.roomNumber}</td>
                  <td>{new Date(b.checkInDate).toLocaleDateString()} → {new Date(b.checkOutDate).toLocaleDateString()}</td>
                  <td>{b.nights}</td>
                  <td>{b.totalAmount.toLocaleString()} RWF</td>
                  <td><span className={`pill ${
                    b.paymentStatus==='Paid'?'bg-green-100 text-green-700':
                    b.paymentStatus==='Partial'?'bg-amber-100 text-amber-700':'bg-red-100 text-red-700'
                  }`}>{b.paymentStatus}</span></td>
                  <td className="text-right">
                    <button className="text-sm text-red-600 hover:underline" onClick={()=>remove(b._id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {list.length===0 && <tr><td colSpan="7" className="text-center text-muted py-6">No bookings yet</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
