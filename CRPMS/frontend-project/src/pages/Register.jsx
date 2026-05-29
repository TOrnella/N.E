import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/client";
import AuthShell from "../components/AuthShell";

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setOk("");
    setLoading(true);
    try {
      await api.post("/auth/register", form);
      setOk("✓ Account created — redirecting to login…");
      setTimeout(() => nav("/login"), 1200);
    } catch (e) {
      setErr(e.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Register to access the CRPMS dashboard"
    >
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label">Username</label>
          <input
            className="input"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
            required
            minLength={3}
          />
        </div>
        <div>
          <label className="label">Password</label>
          <input
            type="password"
            className="input"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />
          <p className="mt-1 text-xs" style={{color:"#3a3633", opacity:0.6}}>
            8+ chars, uppercase, lowercase, number &amp; symbol.
          </p>
        </div>
        {err && <div className="alert alert-error">{err}</div>}
        {ok && <div className="alert alert-success">{ok}</div>}
        <button disabled={loading} className="btn-primary w-full">
          {loading ? "Creating…" : "Create account"}
        </button>
        <p className="text-center text-sm" style={{color:"#3a3633"}}>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold transition" style={{color:"#b85c3a"}}>
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}