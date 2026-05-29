import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../api/auth";
import AuthShell from "../components/AuthShell";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setErr(""); setLoading(true);
    try { await login(form.identifier, form.password); nav("/"); }
    catch (e) { setErr(e.response?.data?.message || "Login failed"); }
    finally { setLoading(false); }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to manage SmartPark">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label">Username or Email</label>
          <input className="input" value={form.identifier}
            onChange={(e) => setForm({ ...form, identifier: e.target.value })} required />
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" className="input" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </div>
        {err && <div className="rounded-lg bg-rust/10 px-3 py-2 text-sm text-rust">{err}</div>}
        <button disabled={loading} className="btn-primary w-full">
          {loading ? "Signing in…" : "Sign in"}
        </button>
        <div className="flex justify-between text-sm">
          <Link to="/register" className="font-semibold text-rust hover:underline">Create account</Link>
          <Link to="/forgot-password" className="font-semibold text-graphite hover:text-ink">Forgot password?</Link>
        </div>
      </form>
    </AuthShell>
  );
}
