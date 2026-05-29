import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import AuthShell from "../components/AuthShell";

export default function ForgotPassword() {
  const [form, setForm] = useState({ username:"", securityAnswer:"", newPassword:"" });
  const [err, setErr] = useState(""); const [ok, setOk] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault(); setErr(""); setOk("");
    try {
      await api.post("/auth/forgot-password", form);
      setOk("Password reset. Redirecting to login…");
      setTimeout(()=>nav("/login"), 900);
    } catch (e) {
      setErr(e.response?.data?.message || "Reset failed");
    }
  };

  return (
    <AuthShell title="Reset your password" subtitle="Verify your identity with your security answer.">
      <form onSubmit={submit} className="space-y-4">
        {err && <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-2">{err}</div>}
        {ok && <div className="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-2">{ok}</div>}
        <div>
          <label className="label">Username or email</label>
          <input className="input" value={form.username} onChange={e=>setForm({...form, username:e.target.value})} required />
        </div>
        <div>
          <label className="label">Security answer</label>
          <input className="input" value={form.securityAnswer} onChange={e=>setForm({...form, securityAnswer:e.target.value})} required />
        </div>
        <div>
          <label className="label">New password</label>
          <input type="password" minLength={6} className="input" value={form.newPassword} onChange={e=>setForm({...form, newPassword:e.target.value})} required />
        </div>
        <button className="btn-primary w-full">Reset password</button>
        <div className="text-sm text-loft-muted text-center">
          Remembered it? <Link className="text-loft-accent hover:underline" to="/login">Back to login</Link>
        </div>
      </form>
    </AuthShell>
  );
}
