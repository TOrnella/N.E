import { useEffect, useState } from "react";
import api from "../api/client";
import { PageHeader, DataTable } from "../components/Page";

export default function Reports() {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [data, setData] = useState({ rows: [], total: 0 });

  const load = (d) => api.get(`/reports/daily?date=${d}`).then((r) => setData(r.data));
  useEffect(() => { load(date); }, [date]);

  return (
    <div>
      <PageHeader title="Daily Parking Payment Report" subtitle="PlateNumber, EntryTime, ExitTime, Duration & AmountPaid">
        <div className="flex items-center gap-3">
          <input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
          <button onClick={() => window.print()} className="btn-primary">Print</button>
        </div>
      </PageHeader>

      <div className="mb-4 inline-flex items-center gap-3 rounded-2xl bg-ink px-5 py-3 text-cream shadow-soft">
        <span className="text-xs uppercase tracking-widest text-cream/60">Total</span>
        <span className="font-display text-2xl font-extrabold">{data.total.toLocaleString()} Rwf</span>
      </div>

      <DataTable
        columns={[
          { key: "PlateNumber", label: "Plate" },
          { key: "EntryTime", label: "Entry", render: (r) => r.EntryTime ? new Date(r.EntryTime).toLocaleString() : "—" },
          { key: "ExitTime", label: "Exit", render: (r) => r.ExitTime ? new Date(r.ExitTime).toLocaleString() : "—" },
          { key: "Duration", label: "Hrs" },
          { key: "AmountPaid", label: "Amount (Rwf)", render: (r) => r.AmountPaid.toLocaleString() },
        ]}
        rows={data.rows}
        empty="No payments on this date"
      />
    </div>
  );
}
