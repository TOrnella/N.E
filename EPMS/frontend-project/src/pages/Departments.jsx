import { useEffect, useState } from "react";
import api from "../services/api";

export default function Departments() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ departmentCode:"", departmentName:"", grossSalary:"", totalDeduction:"" });
  const [msg, setMsg] = useState({ type:"", text:"" });

  const load = async () => setItems((await api.get("/departments")).data);
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault(); setMsg({type:"",text:""});
    try {
      await api.post("/departments", {
        ...form,
        grossSalary: Number(form.grossSalary),
        totalDeduction: Number(form.totalDeduction),
      });
      setForm({ departmentCode:"", departmentName:"", grossSalary:"", totalDeduction:"" });
      setMsg({type:"ok", text:"Department added"}); load();
    } catch (e) {
      setMsg({type:"err", text:e.response?.data?.message || "Failed"});
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="h-title">Departments</h1>
        <p className="text-loft-muted">Define the departments of SmartPark with their gross salary and deductions.</p>
      </div>

      <form onSubmit={submit} className="card grid md:grid-cols-5 gap-4">
        <div><label className="label">Code</label><input className="input" value={form.departmentCode} onChange={e=>setForm({...form, departmentCode:e.target.value.toUpperCase()})} required /></div>
        <div className="md:col-span-2"><label className="label">Name</label><input className="input" value={form.departmentName} onChange={e=>setForm({...form, departmentName:e.target.value})} required /></div>
        <div><label className="label">Gross salary</label><input type="number" className="input" value={form.grossSalary} onChange={e=>setForm({...form, grossSalary:e.target.value})} required /></div>
        <div><label className="label">Total deduction</label><input type="number" className="input" value={form.totalDeduction} onChange={e=>setForm({...form, totalDeduction:e.target.value})} required /></div>
        <div className="md:col-span-5 flex items-center justify-between">
          {msg.text && (
            <div className={`text-sm px-3 py-1 rounded-lg ${msg.type==="ok"?"text-emerald-400 bg-emerald-500/10":"text-red-400 bg-red-500/10"}`}>{msg.text}</div>
          )}
          <button className="btn-primary ml-auto">Add Department</button>
        </div>
      </form>

      <div className="table-wrap">
        <table className="epms">
          <thead><tr><th>Code</th><th>Name</th><th>Gross</th><th>Deduction</th><th>Net</th></tr></thead>
          <tbody>
            {items.map(d => (
              <tr key={d._id}>
                <td className="font-semibold text-loft-accent">{d.departmentCode}</td>
                <td>{d.departmentName}</td>
                <td>{d.grossSalary.toLocaleString()}</td>
                <td>{d.totalDeduction.toLocaleString()}</td>
                <td>{(d.grossSalary - d.totalDeduction).toLocaleString()}</td>
              </tr>
            ))}
            {!items.length && <tr><td colSpan="5" className="text-center text-loft-muted py-8">No departments yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
