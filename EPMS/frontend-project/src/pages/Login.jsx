import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import AuthShell from "../components/AuthShell";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      localStorage.setItem("epms_token", data.token);
      localStorage.setItem("epms_user", JSON.stringify(data.user));
      nav("/");
    } catch (e) {
      setErr(e.response?.data?.message || "Login failed");
    } finally { setLoading(false); }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to your EPMS workspace.">
      <form onSubmit={submit} className="space-y-4">
        {err && <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-2">{err}</div>}
        <div>
          <label className="label">Username or email</label>
          <input className="input" value={form.username} onChange={(e)=>setForm({...form, username:e.target.value})} required />
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" className="input" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} required />
        </div>
        <button className="btn-primary w-full" disabled={loading}>{loading?"Signing in…":"Sign in"}</button>
        <div className="flex items-center justify-between text-sm">
          <Link to="/forgot-password" className="text-loft-accent hover:underline">Forgot password?</Link>
          <Link to="/register" className="text-loft-muted hover:text-loft-text">Create account</Link>
        </div>
      </form>
    </AuthShell>
  );
}
