import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { loginUser } from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      navigate("/dashboard", { replace: true });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email.trim() || !form.password) return setError("Email and password are required");
    if (!form.email.includes("@")) return setError("Invalid email");
    if (form.password.length < 6) return setError("Password too short");

    try {
      const res = await loginUser({
        email: form.email.trim(),
        password: form.password,
      });
      login(res.data);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-card glass-panel">
        <section className="auth-showcase flex flex-col justify-between rounded-[24px]">
          <div className="auth-orb one" />
          <div className="auth-orb two" />

          <div className="relative z-10 max-w-md animate-[revealUp_700ms_ease_both]">
            <span className="kicker">SmartPark Workspace</span>
            <h2 className="auth-headline">Manage parts, stock movement, and reports in one clean workspace.</h2>
            <p className="auth-copy">
              A focused system for spare parts operations with clear records, responsive screens, and a professional feel.
            </p>
          </div>

          <div className="relative z-10 grid gap-3 pt-8 sm:grid-cols-2">
            <div className="rounded-[22px] border border-white/12 bg-white/8 p-4 backdrop-blur-sm">
              <p className="text-[0.72rem] uppercase tracking-[0.18em] text-white/68">Tracking</p>
              <p className="mt-2 text-2xl font-bold">Live</p>
              <p className="mt-2 text-sm text-white/72">Stock and movements remain easy to follow.</p>
            </div>
            <div className="rounded-[22px] border border-white/12 bg-white/8 p-4 backdrop-blur-sm">
              <p className="text-[0.72rem] uppercase tracking-[0.18em] text-white/68">Design</p>
              <p className="mt-2 text-2xl font-bold">Clean</p>
              <p className="mt-2 text-sm text-white/72">Balanced visuals without oversized elements.</p>
            </div>
          </div>
        </section>

        <section className="auth-form flex items-center">
          <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md animate-[revealUp_780ms_ease_both]">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a35e47]">Welcome Back</p>
            <h1 className="auth-panel-title text-[#000000]">Sign in to SmartPark</h1>
            <p className="mt-3 text-sm leading-6 text-[#464646]">
              Access inventory data, record stock movement, and review reports from one place.
            </p>

            {error && <div className="error-banner mt-6">{error}</div>}

            <div className="mt-7 space-y-4">
              <div>
                <label className="field-label" htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  className="input-shell"
                  placeholder="you@example.com"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="field-label" htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={form.password}
                  className="input-shell"
                  placeholder="Enter your password"
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary mt-7 w-full">Login</button>

            <p className="mt-5 text-center text-sm text-[#464646]">
              New here?{" "}
              <Link className="font-semibold text-[#a35e47] transition hover:text-[#7f4734]" to="/register">
                Create your account
              </Link>
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
