export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-cream">
      {/* Brand side */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-ink text-cream relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand/30 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-brand grid place-items-center font-bold">H</div>
            <span className="font-display text-xl">HotelPro Rwanda</span>
          </div>
        </div>
        <div className="relative">
          <h1 className="font-display text-4xl leading-tight">
            Run the front desk<br/>like clockwork.
          </h1>
          <p className="mt-4 text-cream/70 max-w-md">
            Bookings, guests, rooms and payments — one calm, reliable workspace
            for the team at HotelPro Kigali.
          </p>
        </div>
        <div className="relative text-xs text-cream/50">© HotelPro Rwanda Ltd</div>
      </div>

      {/* Form side */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="h-9 w-9 rounded-lg bg-brand grid place-items-center text-white font-bold">H</div>
            <span className="font-display text-lg">HotelPro Rwanda</span>
          </div>
          <h2 className="font-display text-3xl text-ink">{title}</h2>
          {subtitle && <p className="mt-1 text-charcoal/70">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-sm text-charcoal/70">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
