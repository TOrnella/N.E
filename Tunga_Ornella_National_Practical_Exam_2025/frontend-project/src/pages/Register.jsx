import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { registerUser } from "../api/api";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.username.trim() || !form.email.trim() || !form.password) {
      return setError("All fields are required");
    }

    if (!form.email.includes("@")) return setError("Invalid email");
    if (form.password.length < 6) return setError("Password too short");

    try {
      await registerUser({
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-card glass-panel">
        <section className="auth-showcase flex flex-col justify-between rounded-[24px]">
          <div className="auth-orb one" />
          <div className="auth-orb two" />

          <div className="relative z-10 max-w-md animate-[revealUp_700ms_ease_both]">
            <span className="kicker">Professional Inventory Suite</span>
            <h2 className="auth-headline">Set up access to a polished inventory system that feels focused and modern.</h2>
            <p className="auth-copy">
              Create your account and step into a cleaner spare-parts workflow built around clarity and responsiveness.
            </p>
          </div>

          <div className="relative z-10 grid gap-3 pt-8 sm:grid-cols-2">
            <div className="rounded-[22px] border border-white/12 bg-white/8 p-4 backdrop-blur-sm">
              <p className="text-[0.72rem] uppercase tracking-[0.18em] text-white/68">Workspace</p>
              <p className="mt-2 text-2xl font-bold">Balanced</p>
              <p className="mt-2 text-sm text-white/72">Professional screens with measured typography.</p>
            </div>
            <div className="rounded-[22px] border border-white/12 bg-white/8 p-4 backdrop-blur-sm">
              <p className="text-[0.72rem] uppercase tracking-[0.18em] text-white/68">Access</p>
              <p className="mt-2 text-2xl font-bold">Secure</p>
              <p className="mt-2 text-sm text-white/72">Start with a clean entry point into the system.</p>
            </div>
          </div>
        </section>

        <section className="auth-form flex items-center">
          <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md animate-[revealUp_780ms_ease_both]">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a35e47]">Create Account</p>
            <h1 className="auth-panel-title text-[#000000]">Register for SmartPark</h1>
            <p className="mt-3 text-sm leading-6 text-[#464646]">
              Set up your user access and begin managing stock with clean dashboards and reports.
            </p>

            {error && <div className="error-banner mt-6">{error}</div>}

            <div className="mt-7 space-y-4">
              <div>
                <label className="field-label" htmlFor="username">Username</label>
                <input
                  id="username"
                  name="username"
                  value={form.username}
                  className="input-shell"
                  placeholder="Operations manager"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="field-label" htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  className="input-shell"
                  placeholder="team@smartpark.com"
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
                  placeholder="Minimum 6 characters"
                  onChange={handleChange}
                />
              </div>
            </div>

            <button className="btn-primary mt-7 w-full">Create Account</button>

            <p className="mt-5 text-center text-sm text-[#464646]">
              Already registered?{" "}
              <Link className="font-semibold text-[#a35e47] transition hover:text-[#7f4734]" to="/login">
                Sign in here
              </Link>
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
