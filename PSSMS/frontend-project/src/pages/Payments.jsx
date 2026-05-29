import { useEffect, useState } from "react";
import api from "../api/client";
import { PageHeader, DataTable } from "../components/Page";

export default function Payments() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ PlateNumber: "", AmountPaid: "" });
  const [msg, setMsg] = useState(""); const [err, setErr] = useState("");

  const load = () => api.get("/payments").then((r) => setItems(r.data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault(); setMsg(""); setErr("");
    try {
      await api.post("/payments", { ...form, AmountPaid: Number(form.AmountPaid) });
      setMsg("Payment recorded successfully.");
      setForm({ PlateNumber: "", AmountPaid: "" });
      load();
    } catch (e) { setErr(e.response?.data?.message || "Failed"); }
  };

  return (
    <div>
           <PageHeader title="Payments" subtitle="Record the bill the driver paid after exit."/>
      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <form onSubmit={submit} className="card space-y-4">
          <h3 className="font-display text-xl font-extrabold">Add payment</h3>
               <p className="text-xs text-graphite">
        </p>
          
          <div><label className="label">Plate Number</label>
            <input className="input" value={form.PlateNumber}
              onChange={(e) => setForm({ ...form, PlateNumber: e.target.value })} required /></div>
          <div><label className="label">Amount Paid (Rwf)</label>
            <input type="number" className="input" value={form.AmountPaid}
              onChange={(e) => setForm({ ...form, AmountPaid: e.target.value })} required /></div>
          {err && <div className="rounded-lg bg-rust/10 px-3 py-2 text-sm text-rust">{err}</div>}
          {msg && <div className="rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700">{msg}</div>}
          <button className="btn-primary w-full">Insert</button>
        </form>

        <DataTable
          columns={[
            { key: "PlateNumber", label: "Plate" },
            { key: "AmountPaid", label: "Amount (Rwf)", render: (r) => r.AmountPaid.toLocaleString() },
            { key: "PaymentDate", label: "Paid On", render: (r) => new Date(r.PaymentDate).toLocaleString() },
          ]}
          rows={items}
        />
      </div>
    </div>
  );
}
