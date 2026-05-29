import { useEffect, useState } from "react";
import api from "../api/client";
import { PageHeader, DataTable } from "../components/Page";

export default function Cars() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ PlateNumber: "", DriverName: "", PhoneNumber: "" });
  const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  const [errors, setErrors] = useState({ PlateNumber: "", DriverName: "", PhoneNumber: "" });

  const load = () => api.get("/cars").then((r) => setItems(r.data));
  useEffect(() => { load(); }, []);

  const validatePlateNumber = (value) => {
    if (value === "") return "";
    const patterns = [
      /^[A-Z]{3} \d{3} [A-Z]$/, // Rwanda: RAB 123 A
      /^[A-Z]{3} \d{3}[A-Z]$/, // Kenya: KDA 456X, Uganda: UBD 234C, South Sudan: SSD 123A
      /^[A-Z] \d{3} [A-Z]{3}$/, // Tanzania: T 123 ABC
      /^[A-Z]{2} \d{4}$/, // Burundi: AB 1234
    ];
    for (const pattern of patterns) {
      if (pattern.test(value)) return "";
    }
    return "Invalid plate number. Examples: RAB 123 A (Rwanda), KDA 456X (Kenya), UBD 234C (Uganda), T 123 ABC (Tanzania), AB 1234 (Burundi), SSD 123A (South Sudan).";
  };

  const validateDriverName = (value) => {
    if (value === "") return "";
    if (/^[a-zA-Z\s]+$/.test(value)) return "";
    return "Only letters and spaces allowed.";
  };

  const validatePhoneNumber = (value) => {
    if (value === "") return "";
    const cleaned = value.replace(/[\s\-\(\)]/g, "");
    if (!/^\+?\d+$/.test(cleaned)) return "Only digits, +, spaces, -, (, ) allowed.";
    const validPrefixes = ['+254', '+256', '+255', '+250', '+257', '+211'];
    const localPrefixes = ['07', '06', '01', '071', '061', '011']; // rough for local
    if (validPrefixes.some(p => cleaned.startsWith(p)) && cleaned.length === 13) return "";
    if (localPrefixes.some(p => cleaned.startsWith(p)) && cleaned.length === 10) return "";
    return "Invalid phone number for East African countries (e.g., +254712345678 or 0712345678).";
  };

  const submit = async (e) => {
    e.preventDefault(); setMsg(""); setErr("");
    if (Object.values(errors).some(e => e !== "")) return;
    try {
      await api.post("/cars", form);
      setMsg("Car added.");
      setForm({ PlateNumber: "", DriverName: "", PhoneNumber: "" });
      setErrors({ PlateNumber: "", DriverName: "", PhoneNumber: "" });
      load();
    } catch (e) { setErr(e.response?.data?.message || "Failed"); }
  };

  return (
    <div>
      <PageHeader title="Cars" subtitle="Register cars and their drivers." />
      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <form onSubmit={submit} className="card space-y-4">
          <h3 className="font-display text-xl font-extrabold">Add car</h3>
          <div><label className="label">Plate Number</label>
            <input className="input" value={form.PlateNumber}
              onChange={(e) => {
                const value = e.target.value.toUpperCase();
                setForm({ ...form, PlateNumber: value });
                setErrors({ ...errors, PlateNumber: validatePlateNumber(value) });
              }} required />
            {errors.PlateNumber && <div className="text-sm text-rust">{errors.PlateNumber}</div>}
          </div>
          <div><label className="label">Driver Name</label>
            <input className="input" value={form.DriverName}
              onChange={(e) => {
                setForm({ ...form, DriverName: e.target.value });
                setErrors({ ...errors, DriverName: validateDriverName(e.target.value) });
              }} required />
            {errors.DriverName && <div className="text-sm text-rust">{errors.DriverName}</div>}
          </div>
          <div><label className="label">Phone Number</label>
            <input className="input" value={form.PhoneNumber}
              onChange={(e) => {
                setForm({ ...form, PhoneNumber: e.target.value });
                setErrors({ ...errors, PhoneNumber: validatePhoneNumber(e.target.value) });
              }} required />
            {errors.PhoneNumber && <div className="text-sm text-rust">{errors.PhoneNumber}</div>}
          </div>
          {err && <div className="rounded-lg bg-rust/10 px-3 py-2 text-sm text-rust">{err}</div>}
          {msg && <div className="rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700">{msg}</div>}
          <button className="btn-primary w-full" disabled={Object.values(errors).some(e => e !== "")}>Insert</button>
        </form>

        <DataTable
          columns={[
            { key: "PlateNumber", label: "Plate" },
            { key: "DriverName", label: "Driver" },
            { key: "PhoneNumber", label: "Phone" },
            { key: "createdAt", label: "Added", render: (r) => new Date(r.createdAt).toLocaleString() },
          ]}
          rows={items}
        />
      </div>
    </div>
  );
}
