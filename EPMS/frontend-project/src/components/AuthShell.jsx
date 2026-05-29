export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="relative hidden lg:flex flex-col justify-between p-12 bg-loft-black overflow-hidden">
        <div className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(600px 400px at 20% 30%, rgba(184,92,58,0.45), transparent), radial-gradient(500px 400px at 80% 80%, rgba(26,26,26,0.5), transparent)",
          }}
        />
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-loft-accent flex items-center justify-center font-bold text-white">SP</div>
          <span className="font-display font-bold text-loft-text">SmartPark · EPMS</span>
        </div>
        <div className="relative z-10 max-w-md">
          <h1 className="font-display text-5xl font-extrabold text-loft-text leading-tight">
            Payroll, made <span className="text-loft-accent">effortless.</span>
          </h1>
          <p className="mt-4 text-loft-muted">
            A modern Employee Payroll Management System for SmartPark — replacing paper with precision.
          </p>
        </div>
        <div className="relative z-10 text-xs text-loft-muted">
          Rubavu District · Western Province · Rwanda
        </div>
      </div>
      <div className="flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <h2 className="h-title">{title}</h2>
          {subtitle && <p className="text-loft-muted mt-1">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
