import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/client";
import AuthShell from "../components/AuthShell";

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [err, setErr] = useState(""); const [ok, setOk] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setErr(""); setOk(""); setLoading(true);
    try {
      await api.post("/auth/register", form);
      setOk("Account created — redirecting to login…");
      setTimeout(() => nav("/login"), 1200);
    } catch (e) {
      setErr(e.response?.data?.message || "Registration failed");
    } finally { setLoading(false); }
  };

  return (
    <AuthShell title="Create your account" subtitle="Register to access the SmartPark dashboard">
      <form onSubmit={submit} className="space-y-4">
        <div><label className="label">Username</label>
          <input className="input" value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })} required minLength={3} /></div>
        <div><label className="label">Email</label>
          <input type="email" className="input" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
        <div><label className="label">Password</label>
          <input type="password" className="input" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <p className="mt-1 text-xs text-graphite">8+ chars, uppercase, lowercase, number & symbol.</p>
        </div>
        {err && <div className="rounded-lg bg-rust/10 px-3 py-2 text-sm text-rust">{err}</div>}
        {ok && <div className="rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700">{ok}</div>}
        <button disabled={loading} className="btn-primary w-full">
          {loading ? "Creating…" : "Create account"}
        </button>
        <p className="text-center text-sm text-graphite">
          Already have an account? <Link to="/login" className="font-semibold text-rust hover:underline">Sign in</Link>
        </p>
      </form>
    </AuthShell>
  );
}
