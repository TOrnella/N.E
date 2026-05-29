import { useEffect, useState } from 'react';
import api from '../api/client';

const TYPES = ['Single', 'Double', 'Suite', 'Deluxe'];

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({ roomNumber:'', roomType:'Single', pricePerNight:'', status:'Available' });
  const [err, setErr] = useState('');

  const load = async () => setRooms((await api.get('/rooms')).data);
  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault(); setErr('');
    try {
      await api.post('/rooms', { ...form, pricePerNight: Number(form.pricePerNight) });
      setForm({ roomNumber:'', roomType:'Single', pricePerNight:'', status:'Available' });
      load();
    } catch (e) { setErr(e.response?.data?.message || 'Failed'); }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <form onSubmit={add} className="card lg:col-span-1 space-y-3">
        <h2 className="font-display text-xl">Add room</h2>
        <div><label className="label">Room number</label>
          <input className="input" value={form.roomNumber} onChange={e=>setForm({...form, roomNumber:e.target.value})} required/></div>
        <div><label className="label">Room type</label>
          <select className="input" value={form.roomType} onChange={e=>setForm({...form, roomType:e.target.value})}>
            {TYPES.map(t=><option key={t}>{t}</option>)}
          </select></div>
        <div><label className="label">Price per night (RWF)</label>
          <input className="input" type="number" min="0" value={form.pricePerNight} onChange={e=>setForm({...form, pricePerNight:e.target.value})} required/></div>
        <div><label className="label">Status</label>
          <select className="input" value={form.status} onChange={e=>setForm({...form, status:e.target.value})}>
            {['Available','Occupied','Maintenance'].map(s=><option key={s}>{s}</option>)}
          </select></div>
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button className="btn-primary w-full">Save room</button>
      </form>

      <div className="card lg:col-span-2">
        <h2 className="font-display text-xl mb-4">All rooms</h2>
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Number</th><th>Type</th><th>Price/Night</th><th>Status</th></tr></thead>
            <tbody>
              {rooms.map(r=>(
                <tr key={r._id}>
                  <td className="font-semibold">{r.roomNumber}</td>
                  <td>{r.roomType}</td>
                  <td>{r.pricePerNight.toLocaleString()} RWF</td>
                  <td><span className={`pill ${
                    r.status==='Available'?'bg-green-100 text-green-700':
                    r.status==='Occupied'?'bg-brand/15 text-brand-dark':'bg-muted/30 text-charcoal'
                  }`}>{r.status}</span></td>
                </tr>
              ))}
              {rooms.length===0 && <tr><td colSpan="4" className="text-center text-muted py-6">No rooms yet</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
