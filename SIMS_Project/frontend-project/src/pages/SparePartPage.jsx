import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { sparePartAPI } from '../utils/api';
import { FiPlus, FiBox, FiSearch } from 'react-icons/fi';

export default function SparePartPage() {
  const [parts, setParts] = useState([]);
  const [form, setForm] = useState({ name: '', category: '', quantity: '', unitPrice: '' });
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => { fetchParts(); }, []);

  const fetchParts = async () => {
    try {
      const res = await sparePartAPI.getAll();
      setParts(res.data);
    } catch { toast.error('Failed to fetch spare parts'); }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.category || !form.quantity || !form.unitPrice) return toast.error('Please fill all fields');
    setLoading(true);
    try {
      const res = await sparePartAPI.create({
        name: form.name, category: form.category,
        quantity: Number(form.quantity), unitPrice: Number(form.unitPrice)
      });
      setParts([res.data, ...parts]);
      setForm({ name: '', category: '', quantity: '', unitPrice: '' });
      toast.success('Spare part added successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add spare part');
    } finally { setLoading(false); }
  };

  const filtered = parts.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-ink">Spare Parts</h1>
        <p className="text-base text-graphite/60 mt-1.5">Register and manage spare parts inventory</p>
      </div>

      <div className="bg-white rounded-2xl shadow-card border border-peach p-8">
        <h2 className="text-xl font-bold text-ink mb-6 flex items-center gap-2.5"><FiPlus className="text-rust text-xl" /> Add New Spare Part</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          <input type="text" name="name" value={form.name} onChange={handleChange} className="input-field" placeholder="Part name" />
          <input type="text" name="category" value={form.category} onChange={handleChange} className="input-field" placeholder="Category" />
          <input type="number" name="quantity" value={form.quantity} onChange={handleChange} className="input-field" placeholder="Quantity" min="0" />
          <input type="number" name="unitPrice" value={form.unitPrice} onChange={handleChange} className="input-field" placeholder="Unit price (RWF)" min="0" step="0.01" />
          <button type="submit" disabled={loading} className="btn-primary flex items-center justify-center gap-2">
            {loading ? 'Adding...' : <><FiPlus /> Add Part</>}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-card border border-peach overflow-hidden">
        <div className="p-5 border-b border-peach flex items-center gap-3">
          <FiSearch className="text-xl text-graphite/60" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-base" placeholder="Search by name or category..." />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-peach/50">
                <th className="table-header">#</th>
                <th className="table-header">Name</th>
                <th className="table-header">Category</th>
                <th className="table-header">Quantity</th>
                <th className="table-header">Unit Price</th>
                <th className="table-header">Total Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-peach">
              {filtered.map((p, i) => (
                <tr key={p._id} className="hover:bg-rust-light/30 transition-colors">
                  <td className="table-cell text-graphite/60">{i + 1}</td>
                  <td className="table-cell font-medium">{p.name}</td>
                  <td className="table-cell"><span className="px-3 py-1.5 bg-rust-light text-rust text-sm font-medium rounded-full">{p.category}</span></td>
                  <td className="table-cell">{p.quantity}</td>
                  <td className="table-cell">{(p.unitPrice || 0).toLocaleString()} RWF</td>
                  <td className="table-cell font-semibold">{(p.totalPrice || 0).toLocaleString()} RWF</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="6" className="text-center py-12 text-base text-graphite/60">No spare parts found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
