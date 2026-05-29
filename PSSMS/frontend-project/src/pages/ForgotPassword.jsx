import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import AuthShell from "../components/AuthShell";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState(""); const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setMsg(""); setLink(""); setLoading(true);
    try {
      const r = await api.post("/auth/forgot-password", { email });
      setMsg(r.data.message);
      if (r.data.resetLink) setLink(r.data.resetLink); // demo
    } catch (e) { setMsg(e.response?.data?.message || "Request failed"); }
    finally { setLoading(false); }
  };

  return (
    <AuthShell title="Forgot your password?" subtitle="Enter your email to receive a reset link.">
      <form onSubmit={submit} className="space-y-4">
        <div><label className="label">Email</label>
          <input type="email" className="input" value={email}
            onChange={(e) => setEmail(e.target.value)} required /></div>
        <button disabled={loading} className="btn-primary w-full">
          {loading ? "Sending…" : "Send reset link"}
        </button>
        {msg && <div className="rounded-lg bg-peach/60 px-3 py-2 text-sm text-ink">{msg}</div>}
        {link && (
          <div className="break-all rounded-lg bg-ink/5 p-3 text-xs">
            Demo link: <a className="font-semibold text-rust" href={link}>{link}</a>
          </div>
        )}
        <p className="text-center text-sm text-graphite">
          <Link to="/login" className="font-semibold text-rust hover:underline">Back to sign in</Link>
        </p>
      </form>
    </AuthShell>
  );
}
