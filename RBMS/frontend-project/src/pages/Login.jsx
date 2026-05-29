import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [err, setErr] = useState(''); const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setErr(''); setLoading(true);
    try { await login(form.identifier, form.password); nav('/'); }
    catch (e) { setErr(e.response?.data?.message || 'Login failed'); }
    finally { setLoading(false); }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to continue."
      footer={<>Don't have an account? <Link to="/register" className="text-brand font-semibold">Create one</Link></>}>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label">Username or email</label>
          <input className="input" value={form.identifier}
            onChange={(e)=>setForm({...form, identifier:e.target.value})} required />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="label">Password</label>
            <Link to="/forgot-password" className="text-sm text-brand hover:underline">Forgot password?</Link>
          </div>
          <input className="input" type="password" value={form.password}
            onChange={(e)=>setForm({...form, password:e.target.value})} required />
        </div>
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button className="btn-primary w-full" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </AuthShell>
  );
}
