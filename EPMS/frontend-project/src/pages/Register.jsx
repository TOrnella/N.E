import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import AuthShell from "../components/AuthShell";

export default function Register() {
  const [form, setForm] = useState({ username:"", email:"", password:"", securityAnswer:"" });
  const [err, setErr] = useState(""); const [ok, setOk] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault(); setErr(""); setOk(""); setLoading(true);
    try {
      await api.post("/auth/register", form);
      setOk("Account created! Redirecting to login…");
      setTimeout(()=>nav("/login"), 900);
    } catch (e) {
      setErr(e.response?.data?.message || "Registration failed");
    } finally { setLoading(false); }
  };

  return (
    <AuthShell title="Create your account" subtitle="Join SmartPark EPMS in seconds.">
      <form onSubmit={submit} className="space-y-4">
        {err && <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-2">{err}</div>}
        {ok && <div className="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-2">{ok}</div>}
        <div>
          <label className="label">Username</label>
          <input className="input" value={form.username} onChange={e=>setForm({...form, username:e.target.value})} required />
        </div>
        <div>
          <label className="label">Email</label>
          <input type="email" className="input" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" minLength={6} className="input" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
        </div>
        <div>
          <label className="label">Security answer (What is your favourite word?)</label>
          <input className="input" value={form.securityAnswer} onChange={e=>setForm({...form, securityAnswer:e.target.value})} required />
          <p className="text-xs text-loft-muted mt-1">Used to recover your password if you forget it.</p>
        </div>
        <button className="btn-primary w-full" disabled={loading}>{loading?"Creating…":"Create account"}</button>
        <div className="text-sm text-loft-muted text-center">
          Already a member? <Link className="text-loft-accent hover:underline" to="/login">Sign in</Link>
        </div>
      </form>
    </AuthShell>
  );
}
