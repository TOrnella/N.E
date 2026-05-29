import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { createStockIn, getSpareParts, getStockIn } from "../api/api";

export default function StockIn() {
  const [data, setData] = useState([]);
  const [parts, setParts] = useState([]);
  const [form, setForm] = useState({ sparePartId: "", quantity: "", supplier: "" });
  const [error, setError] = useState("");

  const load = async () => {
    const [stockRes, partsRes] = await Promise.all([getStockIn(), getSpareParts()]);
    setData(stockRes.data);
    setParts(partsRes.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.sparePartId || !form.quantity || !form.supplier.trim()) {
      setError("All fields are required");
      return;
    }

    if (Number(form.quantity) <= 0) {
      setError("Quantity must be greater than 0");
      return;
    }

    try {
      await createStockIn({
        sparePartId: form.sparePartId,
        quantity: Number(form.quantity),
        supplier: form.supplier.trim()
      });
      setForm({ sparePartId: "", quantity: "", supplier: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to create stock in record");
    }
  };

  return (
    <div className="app-shell">
      <div className="page-container">
        <Navbar />

        <section className="mt-5 glass-panel rounded-[32px] p-6 sm:p-8">
          <div className="page-hero">
            <div>
              <span className="kicker !bg-[#dbf3ef] !text-[#0f766e] !border-[#bde7de]">Stock In</span>
              <h2 className="page-title mt-4">Capture incoming inventory with less friction</h2>
              <p className="page-subtitle">
                Register new quantities, note suppliers, and keep inbound stock movement clean and reviewable.
              </p>
            </div>
            {/* <div className="muted-chip">{data.length} records</div> */}
          </div>

          <div className="dashboard-band mt-8">
            <article className="surface-card glass-panel delay-1">
              <h3 className="text-2xl font-bold text-[#1d1b19]">Record stock in</h3>
              <form onSubmit={submit} className="form-grid mt-6">
                <div className="form-span-6">
                  <label className="field-label" htmlFor="stockin-part">Spare part</label>
                  <select
                    id="stockin-part"
                    className="input-shell"
                    value={form.sparePartId}
                    onChange={(e) => setForm({ ...form, sparePartId: e.target.value })}
                  >
                    <option value="">Select spare part</option>
                    {parts.map((part) => (
                      <option key={part._id} value={part._id}>{part.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-span-6">
                  <label className="field-label" htmlFor="stockin-qty">Quantity</label>
                  <input
                    id="stockin-qty"
                    type="number"
                    className="input-shell"
                    placeholder="25"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  />
                </div>

                <div className="form-span-12">
                  <label className="field-label" htmlFor="stockin-supplier">Supplier</label>
                  <input
                    id="stockin-supplier"
                    className="input-shell"
                    placeholder="AutoPlus Traders"
                    value={form.supplier}
                    onChange={(e) => setForm({ ...form, supplier: e.target.value })}
                  />
                </div>

                {error && <div className="error-banner mt-4">{error}</div>}

                <div className="form-span-12 flex flex-wrap gap-3">
                  <button className="btn-primary" type="submit">Save stock in</button>
                  <button
                    className="btn-secondary"
                    type="button"
                    onClick={() => setForm({ sparePartId: "", quantity: "", supplier: "" })}
                  >
                    Reset fields
                  </button>
                </div>
              </form>
            </article>

            <article className="surface-card glass-panel delay-2">
              <h3 className="text-2xl font-bold text-[#1d1b19]">Inbound summary</h3>
              <div className="mt-5 space-y-4">
                <div className="rounded-[24px] bg-[#f4fbfa] p-5">
                  <p className="text-sm uppercase tracking-[0.16em] text-[#6f6559]">Total quantity received</p>
                  <p className="mt-3 text-3xl font-bold text-[#0f766e]">
                    {data.reduce((sum, item) => sum + Number(item.quantity || 0), 0)}
                  </p>
                </div>
                <div className="rounded-[24px] bg-[#fff8f2] p-5">
                  <p className="text-sm uppercase tracking-[0.16em] text-[#6f6559]">Active suppliers noted</p>
                  <p className="mt-3 text-3xl font-bold text-[#1d1b19]">
                    {new Set(data.map((item) => item.supplier).filter(Boolean)).size || 0}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="surface-card glass-panel mt-5 delay-3">
          <div className="page-hero !mb-4">
            <div>
              <h3 className="text-2xl font-bold text-[#1d1b19]">Recent stock-in records</h3>
              <p className="page-subtitle !mt-2">A responsive activity table for incoming parts and supplier notes.</p>
            </div>
          </div>

          <div className="data-table-wrap">
            <div className="data-table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Part</th>
                    <th>Quantity</th>
                    <th>Supplier</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length ? (
                    data.map((item) => (
                      <tr key={item._id}>
                        <td className="font-semibold text-[#1d1b19]">{item.sparePartId?.name || "Unknown part"}</td>
                        <td><span className="status-chip in">+{item.quantity}</span></td>
                        <td>{item.supplier}</td>
                        <td>{new Date(item.stockInDate).toLocaleDateString()}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="empty-state">No stock-in history available.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
