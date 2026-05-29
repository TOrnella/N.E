import { useEffect, useState } from 'react';
import api from '../api/client';

/**
 * East African country phone patterns (with or without leading +):
 * Rwanda    : +250 7XX XXX XXX  (10 digits after country code)
 * Kenya     : +254 7XX/1XX XXX XXX
 * Uganda    : +256 7XX XXX XXX
 * Tanzania  : +255 6XX/7XX XXX XXX
 * Burundi   : +257 6X/7X XXX XXX
 * Ethiopia  : +251 9X/7X XXX XXXX
 */
const EA_PHONE_REGEX = /^(\+?)(250|254|256|255|257|251)\d{8,9}$/;

function validatePhone(phone) {
  const cleaned = phone.replace(/[\s\-().]/g, '');
  return EA_PHONE_REGEX.test(cleaned);
}

export default function Guests() {
  const [guests, setGuests] = useState([]);
  const [form, setForm] = useState({ fullName:'', phone:'', email:'' });
  const [err, setErr] = useState('');
  const [phoneErr, setPhoneErr] = useState('');

  const load = async () => setGuests((await api.get('/guests')).data);
  useEffect(() => { load(); }, []);

  const handlePhoneChange = (val) => {
    setForm(f => ({ ...f, phone: val }));
    if (val && !validatePhone(val)) {
      setPhoneErr('Enter a valid East African number e.g. +250788123456');
    } else {
      setPhoneErr('');
    }
  };

  const add = async (e) => {
    e.preventDefault(); setErr('');
    if (!validatePhone(form.phone)) {
      setPhoneErr('Enter a valid East African number e.g. +250788123456');
      return;
    }
    try { await api.post('/guests', form); setForm({ fullName:'', phone:'', email:'' }); setPhoneErr(''); load(); }
    catch (e) { setErr(e.response?.data?.message || 'Failed'); }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <form onSubmit={add} className="card lg:col-span-1 space-y-3">
        <h2 className="font-display text-xl">Register guest</h2>
        <div><label className="label">Full name</label>
          <input className="input" value={form.fullName} onChange={e=>setForm({...form, fullName:e.target.value})} required/></div>
        <div>
          <label className="label">Phone</label>
          <input
            className={`input ${phoneErr ? 'border-red-400 focus:ring-red-300' : ''}`}
            placeholder="+250788123456"
            value={form.phone}
            onChange={e=>handlePhoneChange(e.target.value)}
            required
          />
          {phoneErr && <p className="text-xs text-red-600 mt-1">{phoneErr}</p>}
          <p className="text-xs text-charcoal/50 mt-1">Supported: RW +250 · KE +254 · UG +256 · TZ +255 · BI +257 · ET +251</p>
        </div>
        <div><label className="label">Email</label>
          <input className="input" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/></div>
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button className="btn-primary w-full">Save guest</button>
      </form>

      <div className="card lg:col-span-2">
        <h2 className="font-display text-xl mb-4">Guests</h2>
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Name</th><th>Phone</th><th>Email</th></tr></thead>
            <tbody>
              {guests.map(g=>(
                <tr key={g._id}><td className="font-medium">{g.fullName}</td><td>{g.phone}</td><td>{g.email}</td></tr>
              ))}
              {guests.length===0 && <tr><td colSpan="3" className="text-center text-muted py-6">No guests yet</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
