import { useEffect, useState } from "react";
import api from "../api/client";
import { PageHeader, DataTable, StatusChip } from "../components/Page";

export default function Payments() {
  const today = new Date().toISOString().slice(0, 10);
  const [items, setItems] = useState([]);
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    RecordId: "",
    AmountPaid: "",
    ReceivedBy: "",
    PaymentDate: today,
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    const [p, r] = await Promise.all([api.get("/payments"), api.get("/records")]);
    setItems(p.data);
    setRecords(r.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");

    if (!form.RecordId || !form.AmountPaid || !form.ReceivedBy) {
      setErr("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      await api.post("/payments", {
        ...form,
        AmountPaid: Number(form.AmountPaid),
      });
      setMsg("✓ Payment recorded successfully!");
      setForm({
        RecordId: "",
        AmountPaid: "",
        ReceivedBy: "",
        PaymentDate: today,
      });
      load();
    } catch (e) {
      setErr(e.response?.data?.message || "Failed to record payment");
    } finally {
      setLoading(false);
    }
  };

  const openRecords = records.filter(
    (r) => r.PaymentStatus !== "Fully Paid"
  );
  const recById = Object.fromEntries(records.map((r) => [r._id, r]));

  return (
    <div>
      <PageHeader
        title="Payments"
        subtitle="Record what the customer paid for a service."
      />
      <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <form onSubmit={submit} className="card space-y-4">
          <h3 className="font-display text-xl font-extrabold">Add Payment</h3>
          <p className="text-xs leading-relaxed" style={{color:"#3a3633"}}>
            Select an open service record; the system updates its{" "}
            <b>PaymentStatus</b> (Not Paid → Partially Paid → Fully Paid)
            automatically.
          </p>

          <div>
            <label className="label">Service Record</label>
            <select
              className="input"
              value={form.RecordId}
              onChange={(e) =>
                setForm({ ...form, RecordId: e.target.value })
              }
              required
            >
              <option value=""> Select open record </option>
              {openRecords.map((r) => (
                <option key={r._id} value={r._id}>
                  {r.PlateNumber} · {r.ServiceCode} ·{" "}
                  {new Date(r.ServiceDate).toLocaleDateString()} (
                  {r.PaymentStatus})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Amount Paid (Rwf)</label>
            <input
              type="number"
              min="1"
              className="input"
              value={form.AmountPaid}
              onChange={(e) =>
                setForm({ ...form, AmountPaid: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="label">Received By</label>
            <input
              className="input"
              placeholder="Cashier name"
              value={form.ReceivedBy}
              onChange={(e) =>
                setForm({ ...form, ReceivedBy: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="label">Payment Date</label>
            <input
              type="date"
              className="input"
              value={form.PaymentDate}
              readOnly
              style={{backgroundColor:"#fdf6ee", cursor:"default"}}
            />
          </div>

          {err && <div className="alert alert-error">{err}</div>}
          {msg && <div className="alert alert-success">{msg}</div>}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? "Recording..." : "Record Payment"}
          </button>
        </form>

        <DataTable
          columns={[
            {
              key: "PlateNumber",
              label: "Plate",
              render: (p) => recById[p.RecordId]?.PlateNumber || "—",
            },
            {
              key: "ServiceCode",
              label: "Service",
              render: (p) => recById[p.RecordId]?.ServiceCode || "—",
            },
            {
              key: "AmountPaid",
              label: "Amount (Rwf)",
              render: (p) => p.AmountPaid.toLocaleString(),
            },
            { key: "ReceivedBy", label: "Received By" },
            {
              key: "PaymentDate",
              label: "Paid On",
              render: (p) => new Date(p.PaymentDate).toLocaleString(),
            },
            {
              key: "PaymentStatus",
              label: "Record Status",
              render: (p) => (
                <StatusChip value={recById[p.RecordId]?.PaymentStatus || "—"} />
              ),
            },
          ]}
          rows={items}
        />
      </div>
    </div>
  );
}