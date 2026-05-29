import { useEffect, useState } from "react";
import api from "../api/client";
import { PageHeader, DataTable, StatusChip, Modal } from "../components/Page";
import { Pencil, Trash2, FileText } from "lucide-react";

export default function Records() {
  const [items, setItems] = useState([]);
  const [cars, setCars] = useState([]);
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({
    PlateNumber: "",
    ServiceCode: "",
    ServiceDate: "",
  });
  const [editing, setEditing] = useState(null);
  const [bill, setBill] = useState(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    const [r, c, s] = await Promise.all([
      api.get("/records"),
      api.get("/cars"),
      api.get("/services"),
    ]);
    setItems(r.data);
    setCars(c.data);
    setServices(s.data);
  };

  useEffect(() => {
    load();
  }, []);

  const create = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");

    // Validate service date — no future years
    if (form.ServiceDate) {
      const selectedYear = new Date(form.ServiceDate).getFullYear();
      const currentYear = new Date().getFullYear();
      if (selectedYear > currentYear) {
        setErr("Service date cannot be in a future year.");
        return;
      }
    }

    setLoading(true);

    try {
      const r = await api.post("/records", form);
      setMsg(
        `✓ Record created. Service price: ${r.data.servicePrice.toLocaleString()} Rwf — record payment from the Payments page.`
      );
      setForm({ PlateNumber: "", ServiceCode: "", ServiceDate: "" });
      load();
    } catch (e) {
      setErr(e.response?.data?.message || "Failed to create record");
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this record and its payments?")) return;
    try {
      await api.delete(`/records/${id}`);
      load();
    } catch (e) {
      alert("Failed to delete record");
    }
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put(`/records/${editing._id}`, {
        PlateNumber: editing.PlateNumber,
        ServiceCode: editing.ServiceCode,
        ServiceDate: editing.ServiceDate,
      });
      setEditing(null);
      load();
    } catch (e) {
      alert("Failed to update record");
    } finally {
      setLoading(false);
    }
  };

  const showBill = async (id) => {
    const r = await api.get(`/records/${id}/bill`);
    setBill(r.data);
  };

  return (
    <div>
      <PageHeader
        title="Service Records"
        subtitle="Assign a service to a car. Full CRUD + Service Bill."
      />

      <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <form onSubmit={create} className="card space-y-4">
          <h3 className="font-display text-xl font-extrabold">New Record</h3>

          <div>
            <label className="label">Car (Plate Number)</label>
            <select
              className="input"
              value={form.PlateNumber}
              onChange={(e) =>
                setForm({ ...form, PlateNumber: e.target.value })
              }
              required
            >
              <option value=""> Select car </option>
              {cars.map((c) => (
                <option key={c._id} value={c.PlateNumber}>
                  {c.PlateNumber} · {c.Type} {c.Model}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Service</label>
            <select
              className="input"
              value={form.ServiceCode}
              onChange={(e) =>
                setForm({ ...form, ServiceCode: e.target.value })
              }
              required
            >
              <option value=""> Select service </option>
              {services.map((s) => (
                <option key={s._id} value={s.ServiceCode}>
                  {s.ServiceCode} · {s.ServiceName} (
                  {s.ServicePrice.toLocaleString()} Rwf)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Service Date</label>
            <input
              type="date"
              className="input"
              value={form.ServiceDate}
              max={new Date().toISOString().slice(0, 10)}
              onChange={(e) =>
                setForm({ ...form, ServiceDate: e.target.value })
              }
            />
          </div>

          {err && <div className="alert alert-error">{err}</div>}
          {msg && <div className="alert alert-success">{msg}</div>}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? "Creating..." : "Create Record"}
          </button>
        </form>

        <DataTable
          columns={[
            { key: "PlateNumber", label: "Plate" },
            { key: "ServiceCode", label: "Service" },
            {
              key: "ServiceDate",
              label: "Date",
              render: (r) => new Date(r.ServiceDate).toLocaleDateString(),
            },
            {
              key: "AmountPaid",
              label: "Paid (Rwf)",
              render: (r) => r.AmountPaid.toLocaleString(),
            },
            {
              key: "PaymentStatus",
              label: "Status",
              render: (r) => <StatusChip value={r.PaymentStatus} />,
            },
            {
              key: "actions",
              label: "Actions",
              render: (r) => (
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => showBill(r._id)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-all hover:opacity-80"
                    style={{backgroundColor:"#f5d4b8", color:"#3a3633"}}
                  >
                    <FileText className="h-3 w-3" /> Bill
                  </button>
                  <button
                    onClick={() => setEditing(r)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-all hover:opacity-80"
                    style={{backgroundColor:"#3a3633", color:"#fdf6ee"}}
                  >
                    <Pencil className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => remove(r._id)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-all hover:opacity-80"
                    style={{backgroundColor:"rgba(184,92,58,0.12)", color:"#b85c3a", border:"1px solid rgba(184,92,58,0.3)"}}
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ),
            },
          ]}
          rows={items}
        />
      </div>

      {editing && (
        <Modal
          onClose={() => setEditing(null)}
          title="Edit Service Record"
        >
          <form onSubmit={saveEdit} className="space-y-4">
            <div>
              <label className="label">Plate</label>
              <select
                className="input"
                value={editing.PlateNumber}
                onChange={(e) =>
                  setEditing({ ...editing, PlateNumber: e.target.value })
                }
              >
                {cars.map((c) => (
                  <option key={c._id} value={c.PlateNumber}>
                    {c.PlateNumber}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Service</label>
              <select
                className="input"
                value={editing.ServiceCode}
                onChange={(e) =>
                  setEditing({ ...editing, ServiceCode: e.target.value })
                }
              >
                {services.map((s) => (
                  <option key={s._id} value={s.ServiceCode}>
                    {s.ServiceCode} · {s.ServiceName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Service Date</label>
              <input
                type="date"
                className="input"
                max={new Date().toISOString().slice(0, 10)}
                value={new Date(editing.ServiceDate)
                  .toISOString()
                  .slice(0, 10)}
                onChange={(e) =>
                  setEditing({ ...editing, ServiceDate: e.target.value })
                }
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </Modal>
      )}

      {bill && (
        <Modal onClose={() => setBill(null)} title="Service Bill">
          <div className="space-y-2 text-sm">
            <BillRow k="Plate Number" v={bill.PlateNumber} />
            <BillRow
              k="Service Name"
              v={bill.ServiceName}
            />
            <BillRow
              k="Service Date"
              v={
                bill.ServiceDate
                  ? new Date(bill.ServiceDate).toLocaleDateString()
                  : "—"
              }
            />
            <BillRow
              k="Service Price"
              v={`${(bill.ServicePrice || 0).toLocaleString()} Rwf`}
            />
            <BillRow
              k="Amount Paid"
              v={`${(bill.AmountPaid || 0).toLocaleString()} Rwf`}
            />
            <BillRow
              k="Balance"
              v={`${(bill.Balance || 0).toLocaleString()} Rwf`}
            />
            <BillRow
              k="Payment Status"
              v={<StatusChip value={bill.PaymentStatus} />}
            />
            <BillRow
              k="Last Payment"
              v={
                bill.PaymentDate
                  ? new Date(bill.PaymentDate).toLocaleString()
                  : "—"
              }
            />
          </div>
          <button
            onClick={() => window.print()}
            className="btn-primary mt-6 w-full"
          >
            Print Bill
          </button>
        </Modal>
      )}
    </div>
  );
}

const BillRow = ({ k, v }) => (
  <div className="flex justify-between py-2" style={{borderBottom:"1px solid #f5d4b8"}}>
    <span className="font-semibold" style={{color:"#3a3633"}}>{k}</span>
    <span style={{color:"#3a3633"}}>{v}</span>
  </div>
);