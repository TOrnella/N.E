export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="font-display text-3xl font-extrabold">{title}</h1>
        {subtitle && <p className="mt-1 text-graphite">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export function DataTable({ columns, rows, empty = "No data yet" }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white/80 shadow-soft">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-ink">
            <tr>
              {columns.map((c) => <th key={c.key} className="table-th">{c.label}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/5">
            {rows.length === 0 && (
              <tr><td colSpan={columns.length} className="px-4 py-8 text-center text-graphite">{empty}</td></tr>
            )}
            {rows.map((row, i) => (
              <tr key={row._id || i} className="hover:bg-peach/30">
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
