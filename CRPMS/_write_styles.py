import os

# ── index.css ──
css = """\
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html { -webkit-font-smoothing: antialiased; }
  body { background-color: #fdf6ee; min-height: 100vh; color: #3a3633; }
  h1,h2,h3,h4,h5,h6 {
    font-family: "Plus Jakarta Sans", system-ui, sans-serif;
    letter-spacing: -0.02em;
    color: #3a3633;
  }
}

@layer components {
  /* Buttons — solid single color, no gradients */
  .btn-primary {
    @apply inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all
           hover:opacity-90 active:scale-[.98] disabled:opacity-50 disabled:cursor-not-allowed;
    background-color: #b85c3a;
    color: #fdf6ee;
  }
  .btn-dark {
    @apply inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all
           hover:opacity-90 active:scale-[.98] disabled:opacity-50 disabled:cursor-not-allowed;
    background-color: #3a3633;
    color: #fdf6ee;
  }
  .btn-ghost {
    @apply inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-all
           disabled:opacity-50;
    border-color: #3a3633;
    color: #3a3633;
    background: transparent;
  }
  .btn-ghost:hover { background-color: #3a3633; color: #fdf6ee; }

  /* Inputs */
  .input {
    @apply w-full rounded-lg border bg-white px-4 py-2.5 text-sm outline-none transition-all;
    border-color: #f5d4b8;
    color: #3a3633;
  }
  .input::placeholder { color: rgba(58,54,51,0.4); }
  .input:focus { border-color: #d97a4a; box-shadow: 0 0 0 3px rgba(217,122,74,0.15); }
  .input:invalid:not(:placeholder-shown) { border-color: #ef4444; }
  .input-error { border-color: #ef4444 !important; }

  /* Card */
  .card {
    @apply rounded-xl border bg-white p-6 shadow-sm transition-all hover:shadow-md;
    border-color: #f5d4b8;
  }

  /* Labels & text helpers */
  .label { @apply mb-1.5 block text-sm font-semibold; color: #3a3633; }
  .error-text   { @apply mt-1 text-xs font-medium; color: #b85c3a; }
  .success-text { @apply mt-1 text-xs font-medium; color: #16a34a; }

  /* Table */
  .table-th {
    @apply px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider;
    background-color: #3a3633;
    color: #fdf6ee;
  }
  .table-td { @apply px-4 py-3 text-sm; color: #3a3633; }

  /* Chip */
  .chip { @apply inline-flex items-center rounded-full px-3 py-1 text-xs font-bold; }

  /* Alerts */
  .alert { @apply rounded-lg border px-4 py-3 text-sm font-medium; }
  .alert-error   { background-color: rgba(184,92,58,0.08); color: #b85c3a; border-color: rgba(184,92,58,0.25); }
  .alert-success { background-color: rgba(22,163,74,0.08);  color: #15803d; border-color: rgba(22,163,74,0.2); }
  .alert-info    { background-color: rgba(217,122,74,0.08); color: #3a3633; border-color: rgba(217,122,74,0.25); }
}
"""

with open("frontend-project/src/index.css", "w", encoding="utf-8") as f:
    f.write(css)

print("index.css written")
