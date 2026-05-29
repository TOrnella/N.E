import { useEffect, useState } from "react";
import api from "../services/api";

export default function Salaries() {
  const [items, setItems] = useState([]); const [emps, setEmps] = useState([]);
  const [form, setForm] = useState({ employee:"", month:"" });
  const [msg, setMsg] = useState({type:"",text:""});
  const [edit, setEdit] = useState(null); // {id, grossSalary, totalDeduction, month}

  const load = async () => {
    const [s, e] = await Promise.all([api.get("/salaries"), api.get("/employees")]);
    setItems(s.data); setEmps(e.data);
  };
  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault(); setMsg({type:"",text:""});
    try {
      await api.post("/salaries", form);
      setForm({ employee:"", month:"" }); setMsg({type:"ok",text:"Payroll generated"}); load();
    } catch (e) {
      setMsg({type:"err",text:e.response?.data?.message||"Failed"});
    }
  };

  const update = async () => {
    try {
      await api.put(`/salaries/${edit.id}`, {
        grossSalary: Number(edit.grossSalary),
        totalDeduction: Number(edit.totalDeduction),
        month: edit.month,
      });
      setEdit(null); load();
    } catch (e) { alert(e.response?.data?.message || "Failed"); }
  };

  const remove = async (id) => {
    if (!confirm("Delete this payroll record?")) return;
    await api.delete(`/salaries/${id}`); load();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="h-title">Salary / Payroll</h1>
        <p className="text-loft-muted">Generate monthly payroll. Gross & deduction auto-fill from the employee's department.</p>
      </div>

      <form onSubmit={create} className="card grid md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <label className="label">Employee</label>
          <select className="input" value={form.employee} onChange={e=>setForm({...form,employee:e.target.value})} required>
            <option value="">Select…</option>
            {emps.map(e => <option key={e._id} value={e._id}>{e.employeeNumber} — {e.firstName} {e.lastName}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Month (YYYY-MM)</label>
          <input type="month" className="input" value={form.month} onChange={e=>setForm({...form,month:e.target.value})} required />
        </div>
        <div className="flex items-end">
          <button className="btn-primary w-full">Generate</button>
        </div>
        {msg.text && <div className={`md:col-span-4 text-sm px-3 py-1 rounded-lg ${msg.type==="ok"?"text-emerald-400 bg-emerald-500/10":"text-red-400 bg-red-500/10"}`}>{msg.text}</div>}
      </form>

      <div className="table-wrap">
        <table className="epms">
          <thead><tr><th>Month</th><th>Employee</th><th>Department</th><th>Gross</th><th>Deduction</th><th>Net</th><th></th></tr></thead>
          <tbody>
            {items.map(s => (
              <tr key={s._id}>
                <td className="font-semibold">{s.month}</td>
                <td>{s.employee?.firstName} {s.employee?.lastName}</td>
                <td>{s.employee?.department?.departmentName}</td>
                <td>{s.grossSalary.toLocaleString()}</td>
                <td>{s.totalDeduction.toLocaleString()}</td>
                <td className="text-loft-accent font-bold">{s.netSalary.toLocaleString()}</td>
                <td className="space-x-2 text-right">
                  <button className="btn-ghost px-3 py-1.5 text-xs" onClick={()=>setEdit({id:s._id, grossSalary:s.grossSalary, totalDeduction:s.totalDeduction, month:s.month})}>Edit</button>
                  <button className="btn-ghost px-3 py-1.5 text-xs border-red-500/40 text-red-300 hover:bg-red-500/10" onClick={()=>remove(s._id)}>Delete</button>
                </td>
              </tr>
            ))}
            {!items.length && <tr><td colSpan="7" className="text-center text-loft-muted py-8">No payroll yet</td></tr>}
          </tbody>
        </table>
      </div>

      {edit && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-40 p-4" onClick={()=>setEdit(null)}>
          <div className="card w-full max-w-md" onClick={e=>e.stopPropagation()}>
            <h3 className="font-display font-bold text-xl mb-4">Edit payroll</h3>
            <div className="space-y-3">
              <div><label className="label">Month</label><input type="month" className="input" value={edit.month} onChange={e=>setEdit({...edit, month:e.target.value})} /></div>
              <div><label className="label">Gross salary</label><input type="number" className="input" value={edit.grossSalary} onChange={e=>setEdit({...edit, grossSalary:e.target.value})} /></div>
              <div><label className="label">Total deduction</label><input type="number" className="input" value={edit.totalDeduction} onChange={e=>setEdit({...edit, totalDeduction:e.target.value})} /></div>
              <div className="flex gap-2 justify-end pt-2">
                <button className="btn-ghost" onClick={()=>setEdit(null)}>Cancel</button>
                <button className="btn-primary" onClick={update}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
