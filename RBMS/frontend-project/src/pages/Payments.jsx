import { useEffect, useState } from 'react';
import api from '../api/client';

const today = new Date().toISOString().slice(0, 10);

export default function Payments() {
  const [list, setList] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({ booking:'', paymentDate: today, amountPaid:'', receivedBy:'' });
  const [err, setErr] = useState('');

  const load = async () => {
    const [p, b] = await Promise.all([api.get('/payments'), api.get('/bookings')]);
    setList(p.data); setBookings(b.data);
  };
  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault(); setErr('');
    if (form.paymentDate > today) return setErr('Payment date cannot be in the future.');
    if (Number(form.amountPaid) <= 0) return setErr('Amount must be greater than zero.');
    try {
      await api.post('/payments', { ...form, amountPaid: Number(form.amountPaid) });
      setForm({ booking:'', paymentDate: today, amountPaid:'', receivedBy:'' });
      load();
    } catch (e) { setErr(e.response?.data?.message || 'Failed'); }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <form onSubmit={add} className="card lg:col-span-1 space-y-3">
        <h2 className="font-display text-xl">Record payment</h2>
        <div><label className="label">Booking</label>
          <select className="input" value={form.booking} onChange={e=>setForm({...form, booking:e.target.value})} required>
            <option value="">— select —</option>
            {bookings.map(b=><option key={b._id} value={b._id}>
              {b.guest?.fullName} · #{b.room?.roomNumber} · {b.totalAmount.toLocaleString()} RWF
            </option>)}
          </select></div>
        <div><label className="label">Payment date</label>
          <input className="input" type="date" max={today} value={form.paymentDate} onChange={e=>setForm({...form, paymentDate:e.target.value})} required/></div>
        <div><label className="label">Amount paid (RWF)</label>
          <input className="input" type="number" min="1" value={form.amountPaid} onChange={e=>setForm({...form, amountPaid:e.target.value})} required/></div>
        <div><label className="label">Received by</label>
          <input className="input" value={form.receivedBy} onChange={e=>setForm({...form, receivedBy:e.target.value})} required/></div>
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button className="btn-primary w-full">Save payment</button>
      </form>

      <div className="card lg:col-span-2">
        <h2 className="font-display text-xl mb-4">Payments</h2>
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Date</th><th>Guest</th><th>Room</th><th>Amount</th><th>Received by</th></tr></thead>
            <tbody>
              {list.map(p=>(
                <tr key={p._id}>
                  <td>{new Date(p.paymentDate).toLocaleDateString()}</td>
                  <td>{p.booking?.guest?.fullName}</td>
                  <td>#{p.booking?.room?.roomNumber}</td>
                  <td className="font-semibold">{p.amountPaid.toLocaleString()} RWF</td>
                  <td>{p.receivedBy}</td>
                </tr>
              ))}
              {list.length===0 && <tr><td colSpan="5" className="text-center text-muted py-6">No payments yet</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
