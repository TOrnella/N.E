import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { stockInAPI, sparePartAPI } from '../utils/api';
import { FiPlus, FiArrowDown, FiSearch } from 'react-icons/fi';

export default function StockInPage() {
  const [stockIns, setStockIns] = useState([]);
  const [parts, setParts] = useState([]);
  const [form, setForm] = useState({ sparePartId: '', stockInQuantity: '', stockInDate: '' });
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchStockIns();
    sparePartAPI.getAll().then(r => setParts(r.data)).catch(() => {});
  }, []);

  const fetchStockIns = async () => {
    try {
      const res = await stockInAPI.getAll();
      setStockIns(res.data);
    } catch { toast.error('Failed to fetch stock in records'); }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.sparePartId || !form.stockInQuantity) return toast.error('Please fill all fields');
    setLoading(true);
    try {
      const res = await stockInAPI.create({
        sparePartId: form.sparePartId,
        stockInQuantity: Number(form.stockInQuantity),
        stockInDate: form.stockInDate || undefined
      });
      setStockIns([res.data, ...stockIns]);
      setForm({ sparePartId: '', stockInQuantity: '', stockInDate: '' });
      toast.success('Stock in recorded successfully');
      fetchStockIns();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to record stock in');
    } finally { setLoading(false); }
  };

  const filtered = stockIns.filter(s =>
    s.sparePart?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Stock In</h1>
        <p className="text-graphite/60 mt-1">Record incoming stock deliveries</p>
      </div>

      <div className="bg-white rounded-xl shadow-card border border-peach p-6">
        <h2 className="text-lg font-bold text-ink mb-4 flex items-center gap-2"><FiPlus className="text-rust" /> New Stock In</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <select name="sparePartId" value={form.sparePartId} onChange={handleChange} className="input-field">
            <option value="">Select spare part</option>
            {parts.map(p => <option key={p._id} value={p._id}>{p.name} ({p.quantity} in stock)</option>)}
          </select>
          <input type="number" name="stockInQuantity" value={form.stockInQuantity} onChange={handleChange} className="input-field" placeholder="Quantity received" min="1" />
          <input type="date" name="stockInDate" value={form.stockInDate} onChange={handleChange} className="input-field" />
          <button type="submit" disabled={loading} className="btn-primary flex items-center justify-center gap-2">
            {loading ? 'Recording...' : <><FiArrowDown /> Record Stock In</>}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-card border border-peach overflow-hidden">
        <div className="p-4 border-b border-peach flex items-center gap-3">
          <FiSearch className="text-graphite/60" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-sm" placeholder="Search by spare part name..." />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-peach/50">
                <th className="table-header">#</th>
                <th className="table-header">Spare Part</th>
                <th className="table-header">Quantity</th>
                <th className="table-header">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-peach">
              {filtered.map((s, i) => (
                <tr key={s._id} className="hover:bg-rust-light/30 transition-colors">
                  <td className="table-cell text-graphite/60">{i + 1}</td>
                  <td className="table-cell font-medium">{s.sparePart?.name || 'Unknown'}</td>
                  <td className="table-cell"><span className="font-semibold text-rust">+{s.stockInQuantity}</span></td>
                  <td className="table-cell text-graphite/60">{new Date(s.stockInDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="4" className="text-center py-8 text-graphite/60">No stock in records found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
