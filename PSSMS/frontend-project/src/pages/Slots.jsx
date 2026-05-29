import { useEffect, useState } from "react";
import api from "../api/client";
import { PageHeader, DataTable } from "../components/Page";
import { AlertCircle } from "lucide-react";

const VALID_SLOTS = [
  "A01", "A02", "A03", "A04", "A05", "A06", "A07", "A08", "A09", "A10",
  "B01", "B02", "B03", "B04", "B05", "B06", "B07", "B08", "B09", "B10",
];

export default function Slots() {
  const [items, setItems] = useState([]);
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ SlotNumber: "", SlotStatus: "Available" });
  const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  const [slotError, setSlotError] = useState("");

  const load = () => {
    api.get("/slots").then((r) => setItems(r.data));
    api.get("/records").then((r) => setRecords(r.data));
  };
  useEffect(() => { load(); }, []);

  const getOccupiedSlots = () => {
    return records
      .filter(item => !item.ExitTime)
      .map(item => item.SlotNumber.toUpperCase());
  };

  const SlotCard = ({ slot }) => {
    const isOccupied = getOccupiedSlots().includes(slot);
    return (
      <div className={`p-3 rounded-lg text-center font-semibold transition-all ${
        isOccupied 
          ? "bg-rust/20 text-rust border border-rust/30" 
          : "bg-emerald-500/10 text-emerald-700 border border-emerald-500/30"
      }`}>
        <div className="text-lg">{slot}</div>
        <div className="text-xs mt-1">
          {isOccupied ? "Occupied" : "Available"}
        </div>
      </div>
    );
  };

  const validateSlotNumber = (value) => {
    if (value === "") return "";
    const slotUpper = value.toUpperCase().trim();
    if (!VALID_SLOTS.includes(slotUpper)) {
      return "Slot doesn't exist.";
    }
    return "";
  };

  const submit = async (e) => {
    e.preventDefault(); setMsg(""); setErr(""); setSlotError("");
    
    const slotUpper = form.SlotNumber.toUpperCase().trim();
    if (!VALID_SLOTS.includes(slotUpper)) {
      setSlotError("Slot doesn't exist.");
      return;
    }
    
    try {
      await api.post("/slots", { SlotNumber: slotUpper, SlotStatus: form.SlotStatus });
      setMsg("Slot added.");
      setForm({ SlotNumber: "", SlotStatus: "Available" });
      load();
    } catch (e) { setErr(e.response?.data?.message || "Failed"); }
  };

  return (
    <div>
      <PageHeader title="Parking Slots" subtitle="Define slots and their status." />

      {/* Parking Slots Status Display */}
      <div className="mb-6">
        <h3 className="font-display text-lg font-extrabold mb-4">Parking Slots Status</h3>
        
        {/* Section A */}
        <div className="mb-6">
          <h4 className="font-semibold text-graphite mb-3">Section A</h4>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {["A01", "A02", "A03", "A04", "A05", "A06", "A07", "A08", "A09", "A10"].map(slot => (
              <SlotCard key={slot} slot={slot} />
            ))}
          </div>
        </div>

        {/* Section B */}
        <div>
          <h4 className="font-semibold text-graphite mb-3">Section B</h4>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {["B01", "B02", "B03", "B04", "B05", "B06", "B07", "B08", "B09", "B10"].map(slot => (
              <SlotCard key={slot} slot={slot} />
            ))}
          </div>
        </div>
      </div>


      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <form onSubmit={submit} className="card space-y-4">
          <h3 className="font-display text-xl font-extrabold">Add slot</h3>
          <div>
            <label className="label">Slot Number</label>
            <input className="input" value={form.SlotNumber}
              onChange={(e) => {
                const value = e.target.value.toUpperCase();
                setForm({ ...form, SlotNumber: value });
                setSlotError(validateSlotNumber(value));
              }} required />
            {slotError && (
              <div className="text-sm text-rust mt-1 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {slotError}
              </div>
            )}
          </div>
          <div><label className="label">Status</label>
            <select className="input" value={form.SlotStatus}
              onChange={(e) => setForm({ ...form, SlotStatus: e.target.value })}>
              <option>Available</option><option>Occupied</option>
            </select></div>
          {err && <div className="rounded-lg bg-rust/10 px-3 py-2 text-sm text-rust">{err}</div>}
          {msg && <div className="rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700">{msg}</div>}
          <button className="btn-primary w-full" disabled={!form.SlotNumber || slotError}>Insert</button>
        </form>

        <DataTable
          columns={[
            { key: "SlotNumber", label: "Slot" },
            { key: "SlotStatus", label: "Status", render: (r) => (
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                r.SlotStatus === "Available" ? "bg-emerald-500/15 text-emerald-700" : "bg-rust/15 text-rust"
              }`}>{r.SlotStatus}</span>
            )},
            { key: "createdAt", label: "Added", render: (r) => new Date(r.createdAt).toLocaleString() },
          ]}
          rows={items}
        />
      </div>
    </div>
  );
}

