import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [err, setErr] = useState(''); const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    if (form.password.length < 6) return setErr('Password must be at least 6 characters.');
    if (form.password !== form.confirm) return setErr('Passwords do not match.');
    setLoading(true);
    try { await register(form.username, form.email, form.password); nav('/'); }
    catch (e) { setErr(e.response?.data?.message || 'Registration failed'); }
    finally { setLoading(false); }
  };

  return (
    <AuthShell title="Create your account" subtitle="Start managing bookings in minutes."
      footer={<>Already have an account? <Link to="/login" className="text-brand font-semibold">Sign in</Link></>}>
      <form onSubmit={submit} className="space-y-4">
        <div><label className="label">Username</label>
          <input className="input" value={form.username} onChange={(e)=>setForm({...form, username:e.target.value})} required minLength={3}/></div>
        <div><label className="label">Email</label>
          <input className="input" type="email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} required/></div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="label">Password</label>
            <input className="input" type="password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} required/></div>
          <div><label className="label">Confirm</label>
            <input className="input" type="password" value={form.confirm} onChange={(e)=>setForm({...form, confirm:e.target.value})} required/></div>
        </div>
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button className="btn-primary w-full" disabled={loading}>{loading ? 'Creating…' : 'Create account'}</button>
      </form>
    </AuthShell>
  );
}
