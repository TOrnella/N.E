import { useEffect, useState } from "react";
import api from "../api/client";
import { PageHeader, DataTable } from "../components/Page";
import { Pencil, Trash2, FileText, X, AlertCircle } from "lucide-react";

const VALID_SLOTS = [
  "A01", "A02", "A03", "A04", "A05", "A06", "A07", "A08", "A09", "A10",
  "B01", "B02", "B03", "B04", "B05", "B06", "B07", "B08", "B09", "B10",
];

export default function Records() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ PlateNumber: "", SlotNumber: "" });
  const [editing, setEditing] = useState(null);
  const [bill, setBill] = useState(null);
  const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  const [errors, setErrors] = useState({ PlateNumber: "", SlotNumber: "" });

  const load = () => api.get("/records").then((r) => setItems(r.data));
  useEffect(() => { load(); }, []);

  const getOccupiedSlots = () => {
    return items
      .filter(item => !item.ExitTime)
      .map(item => item.SlotNumber.toUpperCase());
  };

  const getActivePlates = () => {
    return items
      .filter(item => !item.ExitTime)
      .map(item => item.PlateNumber.toUpperCase());
  };

  const validatePlateNumber = (value) => {
    if (value === "") return "";
    const activePlates = getActivePlates();
    if (activePlates.includes(value.toUpperCase())) {
      return "This vehicle is already parked.";
    }
    return "";
  };

  const validateSlotNumber = (value) => {
    if (value === "") return "";
    const slotUpper = value.toUpperCase().trim();
    if (!VALID_SLOTS.includes(slotUpper)) {
      return "Slot doesn't exist. Valid slots: A01-A10, B01-B10.";
    }
    const occupiedSlots = getOccupiedSlots();
    if (occupiedSlots.includes(slotUpper)) {
      return "This parking slot is already occupied.";
    }
    return "";
  };

  const create = async (e) => {
    e.preventDefault(); setMsg(""); setErr("");
    if (errors.PlateNumber || errors.SlotNumber || !form.PlateNumber || !form.SlotNumber) {
      setErr("Please fix validation errors before submitting.");
      return;
    }
    try {
      await api.post("/records", {
        PlateNumber: form.PlateNumber.toUpperCase(),
        SlotNumber: form.SlotNumber.toUpperCase().trim()
      });
      setMsg("Record created — slot marked Occupied.");
      setForm({ PlateNumber: "", SlotNumber: "" });
      setErrors({ PlateNumber: "", SlotNumber: "" });
      load();
    } catch (e) { setErr(e.response?.data?.message || "Failed"); }
  };

  const registerExit = async (id) => {
    setErr(""); setMsg("");
    try {
      const r = await api.put(`/records/${id}`, { ExitTime: new Date().toISOString() });
       const amt = r.data.suggestedAmount?.toLocaleString() || "0";
      const plate = r.data.record?.PlateNumber || "";
      setMsg(`Exit registered for ${plate}. Suggested bill: ${amt} Rwf. Go to Payments to record it.`);
      load();
    } catch (e) { setErr(e.response?.data?.message || "Failed"); }
  };

  const remove = async (id) => {
    if (!confirm("Delete this record?")) return;
    await api.delete(`/records/${id}`); load();
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    const slotUpper = editing.SlotNumber.toUpperCase().trim();
    
    // Validate slot exists
    if (!VALID_SLOTS.includes(slotUpper)) {
      setErr("Slot doesn't exist. Valid slots: A01-A10, B01-B10.");
      return;
    }
    
    // Validate slot isn't occupied by another vehicle
    const occupiedSlots = getOccupiedSlots();
    if (occupiedSlots.includes(slotUpper) && editing.SlotNumber !== editing.SlotNumber) {
      setErr("This parking slot is already occupied.");
      return;
    }

    await api.put(`/records/${editing._id}`, {
      PlateNumber: editing.PlateNumber, 
      SlotNumber: slotUpper,
      EntryTime: editing.EntryTime,
    });
    setEditing(null); setErr(""); load();
  };

  const showBill = async (id) => {
    const r = await api.get(`/records/${id}/bill`);
    setBill(r.data);
  };

  const Row = ({ k, v }) => (
    <div className="flex justify-between border-b border-ink/10 py-1.5">
      <span className="font-semibold text-graphite">{k}</span><span className="text-ink">{v}</span>
    </div>
  );

  const Modal = ({ children, title, onClose }) => (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4 backdrop-blur">
      <div className="w-full max-w-md rounded-2xl bg-cream p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-xl font-extrabold">{title}</h3>
          <button onClick={onClose}><X /></button>
        </div>
        {children}
      </div>
    </div>
  );

  return (
    <div>
      <PageHeader title="Parking Records" subtitle="Entries, exits, full CRUD + bill generation." />

      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <form onSubmit={create} className="card space-y-4">
          <h3 className="font-display text-xl font-extrabold">New entry</h3>
          <div>
            <label className="label">Plate Number</label>
            <input className="input" value={form.PlateNumber}
              onChange={(e) => {
                const value = e.target.value.toUpperCase();
                setForm({ ...form, PlateNumber: value });
                setErrors({ ...errors, PlateNumber: validatePlateNumber(value) });
              }} required />
            {errors.PlateNumber && (
              <div className="text-sm text-rust mt-1 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.PlateNumber}
              </div>
            )}
          </div>
          <div>
            <label className="label">Slot Number</label>
            <input className="input" value={form.SlotNumber}
              onChange={(e) => {
                const value = e.target.value.toUpperCase();
                setForm({ ...form, SlotNumber: value });
                setErrors({ ...errors, SlotNumber: validateSlotNumber(value) });
              }} required />
            {errors.SlotNumber && (
              <div className="text-sm text-rust mt-1 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.SlotNumber}
              </div>
            )}
          </div>
          {err && <div className="rounded-lg bg-rust/10 px-3 py-2 text-sm text-rust">{err}</div>}
          {msg && <div className="rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700">{msg}</div>}
          <button className="btn-primary w-full" disabled={!form.PlateNumber || !form.SlotNumber || errors.PlateNumber || errors.SlotNumber}>Insert (Entry)</button>
        </form>

        <DataTable
          columns={[
            { key: "PlateNumber", label: "Plate" },
            { key: "SlotNumber", label: "Slot" },
            { key: "EntryTime", label: "Entry", render: (r) => new Date(r.EntryTime).toLocaleString() },
            { key: "ExitTime", label: "Exit", render: (r) => r.ExitTime ? new Date(r.ExitTime).toLocaleString() : <span className="text-rust font-semibold">In park</span> },
            { key: "Duration", label: "Hrs" },
            { key: "actions", label: "Actions", render: (r) => (
              <div className="flex flex-wrap gap-1">
                {!r.ExitTime && (
                  <button onClick={() => registerExit(r._id)}
                    className="rounded-lg bg-rust px-2.5 py-1 text-xs font-bold text-cream hover:bg-ember">
                    Register exit
                  </button>
                )}
                <button onClick={() => showBill(r._id)} 
                className="rounded-lg bg-ink px-2.5 py-1 text-xs font-bold text-cream">
                  <FileText className="inline h-3 w-3" /> Bill
                </button>
                <button onClick={() => setEditing(r)} 
                className="rounded-lg bg-peach px-2.5 py-1 text-xs font-bold text-ink">
                  <Pencil className="inline h-3 w-3" />
                </button>
                <button onClick={() => remove(r._id)}
                 className="rounded-lg bg-rust/15 px-2.5 py-1 text-xs font-bold text-rust">
                  <Trash2 className="inline h-3 w-3" />
                </button>
              </div>
            )},
          ]}
          rows={items}
        />
      </div>

      {editing && (
        <Modal onClose={() => setEditing(null)} title="Edit record">
          <form onSubmit={saveEdit} className="space-y-3">
            <div><label className="label">Plate</label>
              <input className="input" value={editing.PlateNumber}
                onChange={(e) => setEditing({ ...editing, PlateNumber: e.target.value })} /></div>
            <div><label className="label">Slot</label>
              <input className="input" value={editing.SlotNumber}
                onChange={(e) => setEditing({ ...editing, SlotNumber: e.target.value })} /></div>
            <div><label className="label">Entry Time</label>
              <input type="datetime-local" className="input"
                value={new Date(editing.EntryTime).toISOString().slice(0, 16)}
                onChange={(e) => setEditing({ ...editing, EntryTime: e.target.value })} /></div>
            <button className="btn-primary w-full">Save</button>
          </form>
        </Modal>
      )}

      {bill && (
        <Modal onClose={() => setBill(null)} title="Parking Bill">
          <div className="space-y-2 text-sm">
            <Row k="Plate Number" v={bill.PlateNumber} />
            <Row k="Entry Time" v={bill.EntryTime ? new Date(bill.EntryTime).toLocaleString() : "—"} />
            <Row k="Exit Time" v={bill.ExitTime ? new Date(bill.ExitTime).toLocaleString() : "—"} />
            <Row k="Duration" v={`${bill.Duration} hour(s)`} />
            <Row k="Amount Paid" v={`${(bill.AmountPaid || 0).toLocaleString()} Rwf`} />
            <Row k="Payment Date" v={bill.PaymentDate ? new Date(bill.PaymentDate).toLocaleString() : "—"} />
          </div>
          <button onClick={() => window.print()} className="btn-primary mt-4 w-full">Print</button>
        </Modal>
      )}
    </div>
  );
}
