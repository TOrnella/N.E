export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-ink via-graphite to-rust md:block">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full " />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full " />
        <div className="relative z-10 flex h-full flex-col justify-between p-12 text-cream">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cream/15 font-display text-xl font-extrabold">P</div>
            <div>
              <div className="font-display text-xl font-extrabold">SmartPark</div>
              <div className="text-xs uppercase tracking-[0.3em] text-cream/60">PSSMS</div>
            </div>
          </div>
          <div>
            <h1 className="font-display text-5xl font-extrabold leading-tight">
              Park smarter.<br/>Bill faster.
            </h1>
            <p className="mt-4 max-w-md text-cream/70">
              Real-time slot tracking, automated hourly billing and daily reports for the parking sales manager in Rubavu.
            </p>
          </div>
          <div className="text-xs text-cream/50">© {new Date().getFullYear()} SmartPark · Rubavu, Rwanda</div>
        </div>
      </div>
      <div className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          <h2 className="font-display text-3xl font-extrabold">{title}</h2>
          {subtitle && <p className="mt-2 text-graphite">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
