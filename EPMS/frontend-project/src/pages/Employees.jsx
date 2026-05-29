import { useEffect, useState } from "react";
import api from "../services/api";

export default function Employees() {
  const [items, setItems] = useState([]); const [deps, setDeps] = useState([]);
  const [form, setForm] = useState({
    employeeNumber:"", firstName:"", lastName:"", position:"", address:"",
    telephone:"", gender:"Male", hiredDate:"", department:""
  });
  const [msg, setMsg] = useState({type:"",text:""});

  const load = async () => {
    const [e, d] = await Promise.all([api.get("/employees"), api.get("/departments")]);
    setItems(e.data); setDeps(d.data);
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault(); setMsg({type:"",text:""});
    try {
      await api.post("/employees", form);
      setForm({ employeeNumber:"", firstName:"", lastName:"", position:"", address:"", telephone:"", gender:"Male", hiredDate:"", department:"" });
      setMsg({type:"ok", text:"Employee added"}); load();
    } catch (e) {
      setMsg({type:"err", text:e.response?.data?.message || "Failed"});
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="h-title">Employees</h1>
        <p className="text-loft-muted">Register SmartPark employees and assign them to a department.</p>
      </div>

      <form onSubmit={submit} className="card grid md:grid-cols-3 gap-4">
        <div><label className="label">Employee #</label><input className="input" value={form.employeeNumber} onChange={e=>setForm({...form,employeeNumber:e.target.value})} required /></div>
        <div><label className="label">First name</label><input className="input" value={form.firstName} onChange={e=>setForm({...form,firstName:e.target.value})} required /></div>
        <div><label className="label">Last name</label><input className="input" value={form.lastName} onChange={e=>setForm({...form,lastName:e.target.value})} required /></div>
        <div><label className="label">Position</label><input className="input" value={form.position} onChange={e=>setForm({...form,position:e.target.value})} required /></div>
        <div><label className="label">Address</label><input className="input" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} required /></div>
        <div><label className="label">Telephone</label><input className="input" value={form.telephone} onChange={e=>setForm({...form,telephone:e.target.value})} required /></div>
        <div>
          <label className="label">Gender</label>
          <select className="input" value={form.gender} onChange={e=>setForm({...form,gender:e.target.value})}>
            <option>Male</option><option>Female</option><option>Other</option>
          </select>
        </div>
        <div><label className="label">Hired date</label><input type="date" className="input" value={form.hiredDate} onChange={e=>setForm({...form,hiredDate:e.target.value})} required /></div>
        <div>
          <label className="label">Department</label>
          <select className="input" value={form.department} onChange={e=>setForm({...form,department:e.target.value})} required>
            <option value="">Select…</option>
            {deps.map(d => <option key={d._id} value={d._id}>{d.departmentCode} — {d.departmentName}</option>)}
          </select>
        </div>
        <div className="md:col-span-3 flex justify-between items-center">
          {msg.text && (
            <div className={`text-sm px-3 py-1 rounded-lg ${msg.type==="ok"?"text-emerald-400 bg-emerald-500/10":"text-red-400 bg-red-500/10"}`}>{msg.text}</div>
          )}
          <button className="btn-primary ml-auto">Add Employee</button>
        </div>
      </form>

      <div className="table-wrap">
        <table className="epms">
          <thead><tr><th>#</th><th>Name</th><th>Position</th><th>Department</th><th>Gender</th><th>Phone</th><th>Hired</th></tr></thead>
          <tbody>
            {items.map(e => (
              <tr key={e._id}>
                <td className="font-mono text-loft-accent">{e.employeeNumber}</td>
                <td>{e.firstName} {e.lastName}</td>
                <td>{e.position}</td>
                <td>{e.department?.departmentName}</td>
                <td>{e.gender}</td>
                <td>{e.telephone}</td>
                <td>{new Date(e.hiredDate).toLocaleDateString()}</td>
              </tr>
            ))}
            {!items.length && <tr><td colSpan="7" className="text-center text-loft-muted py-8">No employees yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
