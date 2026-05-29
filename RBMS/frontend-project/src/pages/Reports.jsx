import { useEffect, useState } from 'react';
import api from '../api/client';

const today = new Date().toISOString().slice(0, 10);

// Print only the element with the given id
function printElement(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const win = window.open('', '_blank', 'width=800,height=600');
  win.document.write(`
    <html>
      <head>
        <title>Bill</title>
        <style>
          body { font-family: sans-serif; color: #1a1a1a; padding: 32px; }
          table { width: 100%; border-collapse: collapse; margin-top: 16px; }
          th { text-align: left; font-size: 11px; text-transform: uppercase;
               letter-spacing: 0.05em; color: #555; padding-bottom: 8px;
               border-bottom: 1px solid #ddd; }
          td { padding: 10px 0; border-bottom: 1px solid #eee; font-size: 13px; }
          .text-right { text-align: right; }
          .summary { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; margin-top: 16px; }
          .summary-box { border: 1px solid #ddd; border-radius: 8px; padding: 12px; }
          .summary-box.accent { background: #1a1a2e; color: white; }
          .label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: #888; }
          .accent .label { color: #ccc; }
          .value { font-size: 18px; font-weight: 600; margin-top: 4px; }
          .header { display: flex; justify-content: space-between; align-items: flex-start; }
          .hotel-name { font-size: 22px; font-weight: 700; }
          .sub { font-size: 12px; color: #666; }
          .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px; font-size: 13px; }
          .muted { color: #888; font-size: 11px; }
        </style>
      </head>
      <body>${el.innerHTML}</body>
    </html>
  `);
  win.document.close();
  win.focus();
  win.print();
  win.close();
}

export default function Reports() {
  const [date, setDate] = useState(today);
  const [daily, setDaily] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bookingId, setBookingId] = useState('');
  const [bill, setBill] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => { api.get('/bookings').then(r => setBookings(r.data)); }, []);

  const loadDaily = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/reports/daily?date=${date}`);
      setDaily(res.data);
    } finally {
      setLoading(false);
    }
  };

  const loadBill = async () => {
    if (!bookingId) return;
    const res = await api.get(`/reports/bill/${bookingId}`);
    setBill(res.data);
  };

  useEffect(() => { loadDaily(); /* eslint-disable-next-line */ }, [date]);

  return (
    <div className="space-y-6">

      {/* ── Daily Report ── */}
      <div className="card">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-xl">Daily Report</h2>
            <p className="text-sm text-charcoal/70">Bookings created &amp; payments collected on the selected day.</p>
          </div>
          <div className="flex items-end gap-3">
            <div>
              <label className="label">Date</label>
              <input className="input" type="date" max={today} value={date}
                onChange={e => setDate(e.target.value)} />
            </div>
            <button className="btn-ghost" onClick={() => window.print()}>Print report</button>
          </div>
        </div>

        {loading && <p className="text-sm text-muted mt-4">Loading…</p>}

        {daily && !loading && (
          <>
            {/* Summary cards */}
            <div className="grid sm:grid-cols-4 gap-3 mt-5">
              <Mini label="Bookings today"   value={daily.bookingCount} />
              <Mini label="Payments today"   value={daily.paymentCount} />
              <Mini label="Total booked"     value={`${daily.totalBooked.toLocaleString()} RWF`} />
              <Mini label="Cash collected"   value={`${daily.totalCollected.toLocaleString()} RWF`} accent />
            </div>

            {/* Bookings table */}
            <h3 className="font-semibold text-sm mt-6 mb-2 text-charcoal/80">Bookings created today</h3>
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr><th>Guest</th><th>Room</th><th>Check-in</th><th>Check-out</th><th>Nights</th><th>Total</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {daily.bookings.length === 0
                    ? <tr><td colSpan="7" className="text-center text-muted py-6">No bookings created on this date</td></tr>
                    : daily.bookings.map(b => (
                        <tr key={b._id}>
                          <td>{b.guest?.fullName}</td>
                          <td>#{b.room?.roomNumber}</td>
                          <td>{new Date(b.checkInDate).toLocaleDateString()}</td>
                          <td>{new Date(b.checkOutDate).toLocaleDateString()}</td>
                          <td>{b.nights}</td>
                          <td>{b.totalAmount.toLocaleString()} RWF</td>
                          <td>
                            <span className={`pill ${
                              b.paymentStatus === 'paid'
                                ? 'bg-green-100 text-green-700'
                                : b.paymentStatus === 'partial'
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-600'
                            }`}>{b.paymentStatus}</span>
                          </td>
                        </tr>
                      ))
                  }
                </tbody>
              </table>
            </div>

            {/* Payments table */}
            <h3 className="font-semibold text-sm mt-6 mb-2 text-charcoal/80">Payments collected today</h3>
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr><th>Guest</th><th>Room</th><th>Amount</th><th>Received by</th></tr>
                </thead>
                <tbody>
                  {daily.payments.length === 0
                    ? <tr><td colSpan="4" className="text-center text-muted py-6">No payments recorded on this date</td></tr>
                    : daily.payments.map(p => (
                        <tr key={p._id}>
                          <td>{p.booking?.guest?.fullName}</td>
                          <td>#{p.booking?.room?.roomNumber}</td>
                          <td className="font-semibold">{p.amountPaid.toLocaleString()} RWF</td>
                          <td>{p.receivedBy}</td>
                        </tr>
                      ))
                  }
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* ── Guest Bill ── */}
      <div className="card">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-xl">Guest Bill</h2>
            <p className="text-sm text-charcoal/70">Select a booking to produce a printable bill.</p>
          </div>
          <div className="flex items-end gap-3">
            <div>
              <label className="label">Booking</label>
              <select className="input" value={bookingId} onChange={e => setBookingId(e.target.value)}>
                <option value="">— select —</option>
                {bookings.map(b => (
                  <option key={b._id} value={b._id}>
                    {b.guest?.fullName} · #{b.room?.roomNumber}
                  </option>
                ))}
              </select>
            </div>
            <button className="btn-primary" onClick={loadBill} disabled={!bookingId}>Generate</button>
          </div>
        </div>

        {bill && (
          <>
            <div id="bill-printable" className="mt-6 border border-muted/30 rounded-xl p-6">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-display text-2xl">HotelPro Rwanda</div>
                  <div className="text-sm text-charcoal/70">Kigali City · Guest Bill</div>
                </div>
                <div className="text-right text-sm">
                  <div>Booking <b>#{bill.booking._id.slice(-6).toUpperCase()}</b></div>
                  <div>{new Date(bill.booking.createdAt).toLocaleString()}</div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mt-4 text-sm">
                <div>
                  <div className="text-muted">Guest</div>
                  <div className="font-medium">{bill.booking.guest.fullName}</div>
                  <div>{bill.booking.guest.phone} · {bill.booking.guest.email}</div>
                </div>
                <div>
                  <div className="text-muted">Stay</div>
                  <div>Room #{bill.booking.room.roomNumber} · {bill.booking.room.roomType}</div>
                  <div>
                    {new Date(bill.booking.checkInDate).toLocaleDateString()} →{' '}
                    {new Date(bill.booking.checkOutDate).toLocaleDateString()} ({bill.booking.nights} nights)
                  </div>
                </div>
              </div>

              <table className="table mt-5">
                <thead>
                  <tr><th>Payment date</th><th>Received by</th><th className="text-right">Amount</th></tr>
                </thead>
                <tbody>
                  {bill.payments.length === 0
                    ? <tr><td colSpan="3" className="text-center text-muted py-3">No payments yet</td></tr>
                    : bill.payments.map(p => (
                        <tr key={p._id}>
                          <td>{new Date(p.paymentDate).toLocaleDateString()}</td>
                          <td>{p.receivedBy}</td>
                          <td className="text-right">{p.amountPaid.toLocaleString()} RWF</td>
                        </tr>
                      ))
                  }
                </tbody>
              </table>

              <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                <Mini label="Total"   value={`${bill.summary.totalAmount.toLocaleString()} RWF`} />
                <Mini label="Paid"    value={`${bill.summary.paid.toLocaleString()} RWF`} />
                <Mini label="Balance" value={`${bill.summary.balance.toLocaleString()} RWF`} accent />
              </div>
            </div>

            <button className="btn-ghost mt-4" onClick={() => printElement('bill-printable')}>
              Print bill
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function Mini({ label, value, accent }) {
  return (
    <div className={`rounded-xl p-4 ${accent ? 'bg-brand text-white' : 'bg-cream border border-muted/20'}`}>
      <div className={`text-xs uppercase tracking-widest ${accent ? 'text-white/80' : 'text-muted'}`}>{label}</div>
      <div className="font-display text-xl mt-1">{value}</div>
    </div>
  );
}
