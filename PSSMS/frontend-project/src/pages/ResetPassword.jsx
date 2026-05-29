import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import api from "../api/client";
import AuthShell from "../components/AuthShell";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const [pwd, setPwd] = useState("");
  const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  const token = params.get("token"); const email = params.get("email");

  const submit = async (e) => {
    e.preventDefault(); setMsg(""); setErr("");
    try {
      await api.post("/auth/reset-password", { token, email, newPassword: pwd });
      setMsg("Password updated. Redirecting…");
      setTimeout(() => nav("/login"), 1200);
    } catch (e) { setErr(e.response?.data?.message || "Reset failed"); }
  };

  return (
    <AuthShell title="Set a new password" subtitle="Choose a strong password.">
      {!token || !email ? (
        <p className="text-rust">Invalid reset link. <Link to="/forgot-password" className="underline">Request a new one</Link>.</p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div><label className="label">New password</label>
            <input type="password" className="input" value={pwd}
              onChange={(e) => setPwd(e.target.value)} required /></div>
          <button className="btn-primary w-full">Update password</button>
          {err && <div className="rounded-lg bg-rust/10 px-3 py-2 text-sm text-rust">{err}</div>}
          {msg && <div className="rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700">{msg}</div>}
        </form>
      )}
    </AuthShell>
  );
}
