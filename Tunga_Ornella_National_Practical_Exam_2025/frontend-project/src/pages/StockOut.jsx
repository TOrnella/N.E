import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { createStockOut, getSpareParts, getStockOut } from "../api/api";

export default function StockOut() {
  const [data, setData] = useState([]);
  const [parts, setParts] = useState([]);
  const [form, setForm] = useState({ sparePartId: "", quantity: "", issuedTo: "", stockOutUnitPrice: "" });
  const [error, setError] = useState("");

  const load = async () => {
    const [stockRes, partsRes] = await Promise.all([getStockOut(), getSpareParts()]);
    setData(stockRes.data);
    setParts(partsRes.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.sparePartId || !form.quantity || !form.stockOutUnitPrice || !form.issuedTo.trim()) {
      setError("All fields are required");
      return;
    }

    if (Number(form.quantity) <= 0) {
      setError("Quantity must be greater than 0");
      return;
    }

    try {
      await createStockOut({
        sparePartId: form.sparePartId,
        quantity: Number(form.quantity),
        stockOutUnitPrice: Number(form.stockOutUnitPrice),
        issuedTo: form.issuedTo.trim()
      });
      setForm({ sparePartId: "", quantity: "", issuedTo: "", stockOutUnitPrice: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to create stock out record");
    }
  };

  return (
    <div className="app-shell">
      <div className="page-container">
        <Navbar />

        <section className="mt-5 glass-panel rounded-[32px] p-6 sm:p-8">
          <div className="page-hero">
            <div>
              <span className="kicker !bg-[#fff0e3] !text-[#8e3d17] !border-[#f4cfb2]">Stock Out</span>
              <h2 className="page-title mt-4">Track outgoing items with a polished issue workflow</h2>
              <p className="page-subtitle">
                Record what leaves inventory, where it goes, and why, all inside a clearer responsive layout.
              </p>
            </div>
            <div className="muted-chip">{data.length} issue records</div>
          </div>

          <div className="dashboard-band mt-8">
            <article className="surface-card glass-panel delay-1">
              <h3 className="text-2xl font-bold text-[#1d1b19]">Record stock out</h3>
              <form onSubmit={submit} className="form-grid mt-6">
                <div className="form-span-6">
                  <label className="field-label" htmlFor="stockout-part">Spare part</label>
                  <select
                    id="stockout-part"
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
                  <label className="field-label" htmlFor="stockout-qty">Quantity</label>
                  <input
                    id="stockout-qty"
                    type="number"
                    className="input-shell"
                    placeholder="5"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  />
                </div>

                <div className="form-span-6">
                  <label className="field-label" htmlFor="stockout-issued">Issued to</label>
                  <input
                    id="stockout-issued"
                    className="input-shell"
                    placeholder="Workshop A"
                    value={form.issuedTo}
                    onChange={(e) => setForm({ ...form, issuedTo: e.target.value })}
                  />
                </div>

                <div className="form-span-6">
                  <label className="field-label" htmlFor="stockout-unit-price">Unit price</label>
                  <input
                    id="stockout-unit-price"
                    type="number"
                    className="input-shell"
                    placeholder="35000"
                    value={form.stockOutUnitPrice}
                    onChange={(e) => setForm({ ...form, stockOutUnitPrice: e.target.value })}
                  />
                </div>

                <div className="form-span-6">
                  <label className="field-label" htmlFor="stockout-total-price">Total price</label>
                  <input
                    id="stockout-total-price"
                    type="number"
                    className="input-shell"
                    placeholder="0"
                    value={Number(form.quantity || 0) * Number(form.stockOutUnitPrice || 0)}
                    readOnly
                    disabled
                  />
                </div>
                

                {error && <div className="error-banner mt-4">{error}</div>}

                <div className="form-span-12 flex flex-wrap gap-3">
                  <button className="btn-primary" type="submit">Save stock out</button>
                  <button
                    className="btn-secondary"
                    type="button"
                    onClick={() => setForm({ sparePartId: "", quantity: "", issuedTo: "", stockOutUnitPrice: "" })}
                  >
                    Reset fields
                  </button>
                </div>
              </form>
            </article>

            <article className="surface-card glass-panel delay-2">
              <h3 className="text-2xl font-bold text-[#1d1b19]">Dispatch summary</h3>
              <div className="mt-5 space-y-4">
                <div className="rounded-[24px] bg-[#fff3ea] p-5">
                  <p className="text-sm uppercase tracking-[0.16em] text-[#6f6559]">Total quantity issued</p>
                  <p className="mt-3 text-3xl font-bold text-[#8e3d17]">
                    {data.reduce((sum, item) => sum + Number(item.quantity || 0), 0)}
                  </p>
                </div>
              

                <div className="rounded-[24px] bg-[#fff8f2] p-5">
                  <p className="text-sm uppercase tracking-[0.16em] text-[#6f6559]">Issue destinations</p>
                  <p className="mt-3 text-3xl font-bold text-[#1d1b19]">
                    {new Set(data.map((item) => item.issuedTo).filter(Boolean)).size || 0}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="surface-card glass-panel mt-5 delay-3">
          <div className="page-hero !mb-4">
            <div>
              <h3 className="text-2xl font-bold text-[#1d1b19]">Recent stock-out records</h3>
              <p className="page-subtitle !mt-2">A cleaner responsive list of issued parts and dispatch reasons.</p>
            </div>
          </div>

          <div className="data-table-wrap">
            <div className="data-table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Part</th>
                    <th>Quantity</th>
                    <th>Issued To</th>
                    <th>Unit Price</th>
                    <th>Total Price</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length ? (
                    data.map((item) => (
                      <tr key={item._id}>
                        <td className="font-semibold text-[#1d1b19]">{item.sparePartId?.name || "Unknown part"}</td>
                        <td><span className="status-chip out">-{item.quantity}</span></td>
                        <td>{item.issuedTo}</td>
                        <td className="font-semibold text-[#8e3d17]">{Number(item.stockOutUnitPrice || 0).toLocaleString()}</td>
                        <td className="font-semibold text-[#8e3d17]">{Number(item.stockOutTotalPrice || 0).toLocaleString()}</td>
                        <td>{new Date(item.stockOutDate).toLocaleDateString()}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="empty-state">No stock-out records yet.</td>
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
