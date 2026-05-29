import { X } from "lucide-react";

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="font-display text-3xl font-extrabold" style={{color:"#3a3633"}}>
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-sm" style={{color:"#3a3633"}}>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export function DataTable({ columns, rows, empty = "No data yet" }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm" style={{borderColor:"#f5d4b8"}}>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} className="table-th">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-sm" style={{color:"#3a3633"}}>
                  {empty}
                </td>
              </tr>
            )}
            {rows.map((row, i) => (
              <tr key={row._id || i} className="border-t transition-colors" style={{borderColor:"#f5d4b8"}}
                onMouseEnter={e=>e.currentTarget.style.backgroundColor="#fdf6ee"}
                onMouseLeave={e=>e.currentTarget.style.backgroundColor="transparent"}>
                {columns.map((c) => (
                  <td key={c.key} className="table-td">
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function StatusChip({ value }) {
  const styles = {
    "Fully Paid":     { backgroundColor:"rgba(22,163,74,0.12)",  color:"#15803d", border:"1px solid rgba(22,163,74,0.3)" },
    "Partially Paid": { backgroundColor:"rgba(217,122,74,0.15)", color:"#b85c3a", border:"1px solid rgba(217,122,74,0.4)" },
    "Not Paid":       { backgroundColor:"rgba(184,92,58,0.12)",  color:"#b85c3a", border:"1px solid rgba(184,92,58,0.3)" },
  };
  const s = styles[value] || { backgroundColor:"rgba(58,54,51,0.08)", color:"#3a3633", border:"1px solid rgba(58,54,51,0.2)" };
  return <span className="chip font-semibold" style={s}>{value}</span>;
}

export function Modal({ onClose, title, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{backgroundColor:"rgba(0,0,0,0.5)"}}>
      <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-2xl mx-4" style={{border:"1px solid #f5d4b8"}}>
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1 transition-all"
          style={{color:"#3a3633"}}
          onMouseEnter={e=>e.currentTarget.style.backgroundColor="#fdf6ee"}
          onMouseLeave={e=>e.currentTarget.style.backgroundColor="transparent"}
        >
          <X className="h-5 w-5" />
        </button>
        <h2 className="font-display text-2xl font-extrabold" style={{color:"#3a3633"}}>
          {title}
        </h2>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}