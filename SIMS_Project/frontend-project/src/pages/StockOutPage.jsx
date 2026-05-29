import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { stockOutAPI, sparePartAPI } from '../utils/api';
import { FiPlus, FiEdit2, FiTrash2, FiArrowUp, FiSearch, FiX } from 'react-icons/fi';

export default function StockOutPage() {
  const [stockOuts, setStockOuts] = useState([]);
  const [parts, setParts] = useState([]);
  const [form, setForm] = useState({ sparePartId: '', stockOutQuantity: '', stockOutUnitPrice: '', stockOutDate: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [soRes, pRes] = await Promise.all([stockOutAPI.getAll(), sparePartAPI.getAll()]);
      setStockOuts(soRes.data);
      setParts(pRes.data);
    } catch { toast.error('Failed to fetch data'); }
  };

  const resetForm = () => {
    setForm({ sparePartId: '', stockOutQuantity: '', stockOutUnitPrice: '', stockOutDate: '' });
    setEditing(null);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.sparePartId || !form.stockOutQuantity) return toast.error('Please fill all fields');
    setLoading(true);
    try {
      if (editing) {
        await stockOutAPI.update(editing, {
          stockOutQuantity: Number(form.stockOutQuantity),
          stockOutUnitPrice: Number(form.stockOutUnitPrice),
          stockOutDate: form.stockOutDate || undefined
        });
        toast.success('Stock out updated successfully');
      } else {
        await stockOutAPI.create({
          sparePartId: form.sparePartId,
          stockOutQuantity: Number(form.stockOutQuantity),
          stockOutUnitPrice: Number(form.stockOutUnitPrice),
          stockOutDate: form.stockOutDate || undefined
        });
        toast.success('Stock out recorded successfully');
      }
      resetForm();
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally { setLoading(false); }
  };

  const handleEdit = (so) => {
    setEditing(so._id);
    setForm({
      sparePartId: so.sparePart?._id || '',
      stockOutQuantity: so.stockOutQuantity,
      stockOutUnitPrice: so.stockOutUnitPrice,
      stockOutDate: so.stockOutDate ? so.stockOutDate.split('T')[0] : ''
    });
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this stock out record? The quantity will be returned to stock.')) return;
    try {
      await stockOutAPI.delete(id);
      toast.success('Record deleted successfully');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  const filtered = stockOuts.filter(s =>
    s.sparePart?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Stock Out</h1>
        <p className="text-graphite/60 mt-1">Process and manage outgoing stock</p>
      </div>

      <div className="bg-white rounded-xl shadow-card border border-peach p-6">
        <h2 className="text-lg font-bold text-ink mb-4 flex items-center gap-2">
          {editing ? <><FiEdit2 className="text-rust" /> Edit Stock Out Record</> : <><FiPlus className="text-rust" /> New Stock Out</>}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <select name="sparePartId" value={form.sparePartId} onChange={handleChange} className="input-field" disabled={!!editing}>
            <option value="">Select spare part</option>
            {parts.map(p => <option key={p._id} value={p._id}>{p.name} ({p.quantity} available)</option>)}
          </select>
          <input type="number" name="stockOutQuantity" value={form.stockOutQuantity} onChange={handleChange} className="input-field" placeholder="Quantity" min="1" />
          <input type="number" name="stockOutUnitPrice" value={form.stockOutUnitPrice} onChange={handleChange} className="input-field" placeholder="Unit price (RWF)" min="0" step="0.01" />
          <input type="date" name="stockOutDate" value={form.stockOutDate} onChange={handleChange} className="input-field" />
          <div className="flex gap-2">
            <button type="submit" disabled={loading} className="btn-primary flex-1 flex items-center justify-center gap-2">
              {loading ? 'Processing...' : editing ? <><FiEdit2 /> Update</> : <><FiArrowUp /> Record</>}
            </button>
            {editing && (
              <button type="button" onClick={resetForm} className="btn-secondary px-3">
                <FiX />
              </button>
            )}
          </div>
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
                <th className="table-header">Qty Out</th>
                <th className="table-header">Unit Price</th>
                <th className="table-header">Total Price</th>
                <th className="table-header">Date</th>
                <th className="table-header text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-peach">
              {filtered.map((s, i) => (
                <tr key={s._id} className="hover:bg-rust-light/30 transition-colors">
                  <td className="table-cell text-graphite/60">{i + 1}</td>
                  <td className="table-cell font-medium">{s.sparePart?.name || 'Unknown'}</td>
                  <td className="table-cell"><span className="font-semibold text-rust">-{s.stockOutQuantity}</span></td>
                  <td className="table-cell">{(s.stockOutUnitPrice || 0).toLocaleString()} RWF</td>
                  <td className="table-cell font-semibold">{(s.stockOutTotalPrice || 0).toLocaleString()} RWF</td>
                  <td className="table-cell text-graphite/60">{new Date(s.stockOutDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                  <td className="table-cell">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => handleEdit(s)} className="p-1.5 text-rust hover:bg-rust-light rounded-lg transition-colors" title="Edit">
                        <FiEdit2 />
                      </button>
                      <button onClick={() => handleDelete(s._id)} className="p-1.5 text-rust hover:bg-rust-light rounded-lg transition-colors" title="Delete">
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="7" className="text-center py-8 text-graphite/60">No stock out records found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
