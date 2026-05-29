import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBox, FiArrowDown, FiArrowUp, FiPieChart, FiPackage, FiTrendingUp, FiAlertTriangle, FiDollarSign } from 'react-icons/fi';
import { sparePartAPI, stockInAPI, stockOutAPI } from '../utils/api';

const cards = [
  { to: '/spare-parts', icon: FiBox, label: 'Spare Parts', desc: 'Manage inventory items' },
  { to: '/stock-in', icon: FiArrowDown, label: 'Stock In', desc: 'Record incoming stock' },
  { to: '/stock-out', icon: FiArrowUp, label: 'Stock Out', desc: 'Process outgoing stock' },
  { to: '/reports', icon: FiPieChart, label: 'Reports', desc: 'View daily reports' },
];

const systemInfoCards = [
  { icon: FiBox, title: 'Inventory Tracking', desc: 'Monitor and manage all spare parts with real-time stock levels and categories.' },
  { icon: FiArrowDown, title: 'Stock Management', desc: 'Record incoming deliveries and outgoing distributions with full traceability.' },
  { icon: FiTrendingUp, title: 'Reporting & Analytics', desc: 'Generate daily stock status and movement reports for informed decisions.' },
  { icon: FiAlertTriangle, title: 'Low Stock Alerts', desc: 'Automatically identify items that need restocking to prevent shortages.' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalParts: 0, totalStockIn: 0, totalStockOut: 0, lowStock: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [parts, stockIns, stockOuts] = await Promise.all([
          sparePartAPI.getAll(),
          stockInAPI.getAll(),
          stockOutAPI.getAll(),
        ]);
        setStats({
          totalParts: parts.data.length,
          totalStockIn: stockIns.data.reduce((s, i) => s + i.stockInQuantity, 0),
          totalStockOut: stockOuts.data.reduce((s, o) => s + o.stockOutQuantity, 0),
          lowStock: parts.data.filter(p => p.quantity < 10).length,
        });
      } catch { /* stats silently fail */ }
    };
    fetchStats();
  }, []);

  const statCards = [
    { icon: FiPackage, label: 'Total Spare Parts', value: stats.totalParts },
    { icon: FiTrendingUp, label: 'Total Stock In', value: stats.totalStockIn },
    { icon: FiDollarSign, label: 'Total Stock Out', value: stats.totalStockOut },
    { icon: FiAlertTriangle, label: 'Low Stock Items', value: stats.lowStock },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-ink">Dashboard</h1>
        <p className="text-base text-graphite/60 mt-1.5">Overview of SmartPark stock inventory management</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-white rounded-2xl shadow-card p-7 border border-peach hover:shadow-card-hover transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-base text-graphite/60 font-medium">{label}</p>
                <p className="text-3xl font-bold text-ink mt-2">{value}</p>
              </div>
              <div className="w-14 h-14 bg-rust-light rounded-xl flex items-center justify-center">
                <Icon className="text-2xl text-rust" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold text-ink mt-4">Quick Navigation</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map(({ to, icon: Icon, label, desc }) => (
          <button
            key={to}
            onClick={() => navigate(to)}
            className="card-dashboard group text-left"
          >
            <div className="w-16 h-16 rounded-xl bg-rust-light flex items-center justify-center mb-5 group-hover:bg-rust transition-colors">
              <Icon className="text-ink text-3xl group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-ink group-hover:text-rust transition-colors">{label}</h3>
            <p className="text-base text-graphite/60 mt-1.5">{desc}</p>
          </button>
        ))}
      </div>

      <h2 className="text-xl font-bold text-ink mt-4">About the System</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {systemInfoCards.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-white rounded-2xl shadow-card p-7 border border-peach">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-rust-light rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon className="text-rust text-xl" />
              </div>
              <div>
                <h3 className="font-semibold text-ink text-base">{title}</h3>
                <p className="text-sm text-graphite/60 mt-1.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
