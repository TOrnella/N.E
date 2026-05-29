import { useEffect, useState } from "react";
import api from "../services/api";

export default function Reports() {
  const [month, setMonth] = useState("");
  const [rows, setRows] = useState([]);

  const load = async () => {
    const { data } = await api.get("/reports/monthly", { params: month ? { month } : {} });
    setRows(data);
  };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [month]);

  const total = rows.reduce((a, r) => a + (r.netSalary || 0), 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="h-title">Monthly Payroll Report</h1>
        <p className="text-loft-muted">FirstName, LastName, Position, Department, Net Salary — per month.</p>
      </div>

      <div className="card flex flex-wrap items-end gap-4">
        <div>
          <label className="label">Filter by month</label>
          <input type="month" className="input" value={month} onChange={e=>setMonth(e.target.value)} />
        </div>
        <button className="btn-ghost" onClick={()=>setMonth("")}>Clear</button>
        <button className="btn-primary ml-auto" onClick={()=>window.print()}>Print report</button>
      </div>

      <div className="table-wrap">
        <table className="epms">
          <thead><tr><th>First name</th><th>Last name</th><th>Position</th><th>Department</th><th>Month</th><th>Net salary (RWF)</th></tr></thead>
          <tbody>
            {rows.map((r,i)=>(
              <tr key={i}>
                <td>{r.firstName}</td><td>{r.lastName}</td><td>{r.position}</td>
                <td>{r.department}</td><td>{r.month}</td>
                <td className="text-loft-accent font-bold">{r.netSalary?.toLocaleString()}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan="6" className="text-center text-loft-muted py-8">No data for this period</td></tr>}
            {!!rows.length && (
              <tr className="bg-loft-surface">
                <td colSpan="5" className="text-right font-semibold">Total net</td>
                <td className="font-bold text-loft-accent">{total.toLocaleString()}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
