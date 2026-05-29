import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { createSparePart, getSpareParts } from "../api/api";

export default function SpareParts() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({ name: "", category: "", unitPrice: "" });
  const [error, setError] = useState("");

  const load = async () => {
    const res = await getSpareParts();
    setData(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.category.trim() || !form.unitPrice) {
      setError("All fields are required");
      return;
    }

    try {
      await createSparePart({
        name: form.name.trim(),
        category: form.category.trim(),
        unitPrice: Number(form.unitPrice)
      });
      setForm({ name: "", category: "", unitPrice: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to create spare part");
    }
  };

  return (
    <div className="app-shell">
      <div className="page-container">
        <Navbar />

        <section className="mt-5 glass-panel rounded-[32px] p-6 sm:p-8">
          <div className="page-hero">
            <div>
              <span className="kicker !bg-[#f7dbc7] !text-[#8e3d17] !border-[#efc5a8]">Spare Parts</span>
              <h2 className="page-title mt-4">Manage your parts catalog with clarity</h2>
              <p className="page-subtitle">
                Add new parts, review categories, and keep pricing visible through a cleaner responsive layout.
              </p>
            </div>
            <div className="muted-chip">{data.length} parts listed</div>
          </div>

          <div className="dashboard-band mt-8">
            <article className="surface-card glass-panel delay-1">
              <h3 className="text-2xl font-bold text-[#1d1b19]">Add a spare part</h3>
              <p className="mt-2 text-sm leading-6 text-[#6f6559]">
                Record the essential details so the part becomes available throughout the workspace.
              </p>

              {error && <div className="error-banner mt-4">{error}</div>}

              <form onSubmit={submit} className="form-grid mt-6">
                <div className="form-span-6">
                  <label className="field-label" htmlFor="part-name">Part name</label>
                  <input
                    id="part-name"
                    className="input-shell"
                    placeholder="Brake pad set"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                <div className="form-span-6">
                  <label className="field-label" htmlFor="part-category">Category</label>
                  <input
                    id="part-category"
                    className="input-shell"
                    placeholder="Braking system"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  />
                </div>

                <div className="form-span-12">
                  <label className="field-label" htmlFor="part-price">Unit price</label>
                  <input
                    id="part-price"
                    type="number"
                    className="input-shell"
                    placeholder="45000"
                    value={form.unitPrice}
                    onChange={(e) => setForm({ ...form, unitPrice: e.target.value })}
                  />
                </div>

                <div className="form-span-12 flex flex-wrap gap-3">
                  <button className="btn-primary" type="submit">Save spare part</button>
                  <button
                    className="btn-secondary"
                    type="button"
                    onClick={() => setForm({ name: "", category: "", unitPrice: "" })}
                  >
                    Clear form
                  </button>
                </div>
              </form>
            </article>

            <article className="surface-card glass-panel delay-2">
              <h3 className="text-2xl font-bold text-[#1d1b19]">Catalog snapshot</h3>
              <div className="mt-5 space-y-4">
                <div className="rounded-[24px] bg-[#fff8f2] p-5">
                  <p className="text-sm uppercase tracking-[0.16em] text-[#6f6559]">Inventory categories</p>
                  <p className="mt-3 text-3xl font-bold text-[#1d1b19]">{new Set(data.map((item) => item.category)).size || 0}</p>
                </div>
                <div className="rounded-[24px] bg-[#f4fbfa] p-5">
                  <p className="text-sm uppercase tracking-[0.16em] text-[#6f6559]">Latest price range</p>
                  <p className="mt-3 text-3xl font-bold text-[#0f766e]">
                    {data.length ? `${Math.min(...data.map((item) => Number(item.unitPrice) || 0)).toLocaleString()} - ${Math.max(...data.map((item) => Number(item.unitPrice) || 0)).toLocaleString()}` : "0 - 0"}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="surface-card glass-panel mt-5 delay-3">
          <div className="page-hero !mb-4">
            <div>
              <h3 className="text-2xl font-bold text-[#1d1b19]">Parts inventory table</h3>
              <p className="page-subtitle !mt-2">Browse your current catalog in a cleaner card-based data view.</p>
            </div>
          </div>

          <div className="data-table-wrap">
            <div className="data-table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Unit Price</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length ? (
                    data.map((item) => (
                      <tr key={item._id}>
                        <td className="font-semibold text-[#1d1b19]">{item.name}</td>
                        <td><span className="muted-chip">{item.category}</span></td>
                        <td className="font-semibold text-[#8e3d17]">{Number(item.unitPrice || 0).toLocaleString()}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="empty-state">No spare parts added yet.</td>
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
