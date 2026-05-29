import { useEffect, useState } from "react";
import api from "../api/client";
import { PageHeader, DataTable } from "../components/Page";
import { FileDown, Printer } from "lucide-react";

export default function Reports() {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [data, setData] = useState({ rows: [], total: 0 });

  const load = (d) => api.get(`/reports/daily?date=${d}`).then((r) => setData(r.data));
  useEffect(() => {
    load(date);
  }, [date]);

  return (
    <div>
      <PageHeader
        title="Daily Service Payment Report"
        subtitle="PlateNumber, ServiceName, ServiceDate & AmountPaid for the selected day."
      >
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <input
            type="date"
            className="input max-w-xs"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <button
            onClick={() => window.print()}
            className="btn-dark flex items-center gap-2"
          >
            <Printer className="h-4 w-4" /> Print
          </button>
        </div>
      </PageHeader>

      <div className="mb-6 inline-flex items-center gap-3 rounded-xl px-5 py-3.5" style={{backgroundColor:"#3a3633", color:"#fdf6ee"}}>
        <span className="text-xs uppercase tracking-widest font-semibold" style={{color:"rgba(253,246,238,0.7)"}}>
          Total collected
        </span>
        <span className="font-display text-3xl font-extrabold" style={{color:"#fdf6ee"}}>
          {data.total.toLocaleString()} Rwf
        </span>
      </div>

      <DataTable
        columns={[
          { key: "PlateNumber", label: "Plate" },
          { key: "ServiceName", label: "Service" },
          {
            key: "ServiceDate",
            label: "Service Date",
            render: (r) =>
              r.ServiceDate ? new Date(r.ServiceDate).toLocaleDateString() : "—",
          },
          {
            key: "AmountPaid",
            label: "Amount (Rwf)",
            render: (r) => r.AmountPaid.toLocaleString(),
          },
          { key: "ReceivedBy", label: "Received By" },
          {
            key: "PaymentDate",
            label: "Paid On",
            render: (r) => new Date(r.PaymentDate).toLocaleString(),
          },
        ]}
        rows={data.rows}
        empty="No payments on this date"
      />
    </div>
  );
}