export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ backgroundColor: "#fdf6ee" }}>
      <div className="w-full max-w-sm">

        {/* Card */}
        <div className="rounded-2xl border bg-white p-8 shadow-sm" style={{ borderColor: "#f5d4b8" }}>

          {/* Logo — top-left inside card */}
          <div className="flex items-center gap-2 mb-6">
            <div
              className="grid h-9 w-9 place-items-center rounded-lg font-display text-sm font-extrabold"
              style={{ backgroundColor: "#3a3633", color: "#fdf6ee" }}
            >C</div>
            <div className="leading-tight">
              <div className="font-display text-base font-extrabold" style={{ color: "#3a3633" }}>SmartPark</div>
              <div className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: "#b85c3a" }}>CRPMS</div>
            </div>
          </div>

          <h2 className="font-display text-2xl font-extrabold" style={{ color: "#3a3633" }}>
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-sm" style={{ color: "#3a3633", opacity: 0.6 }}>{subtitle}</p>
          )}
          <div className="mt-6">{children}</div>
        </div>

        <p className="mt-5 text-center text-xs" style={{ color: "#3a3633", opacity: 0.4 }}>
          © {new Date().getFullYear()} SmartPark · Rubavu, Rwanda
        </p>
      </div>
    </div>
  );
}