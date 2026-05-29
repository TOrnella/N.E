import { useState, useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import { reportAPI } from '../utils/api';
import { FiFileText, FiPrinter, FiCalendar, FiPieChart } from 'react-icons/fi';

export default function ReportsPage() {
  const [stockStatus, setStockStatus] = useState([]);
  const [stockOutReport, setStockOutReport] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [activeTab, setActiveTab] = useState('status');
  const [loading, setLoading] = useState(false);
  const printRef = useRef(null);

  useEffect(() => { fetchReports(); }, [date]);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const [statusRes, outRes] = await Promise.all([
        reportAPI.dailyStockStatus(date),
        reportAPI.dailyStockOutReport(date),
      ]);
      setStockStatus(statusRes.data.report || []);
      setStockOutReport(outRes.data);
    } catch {
      toast.error('Failed to fetch reports');
    } finally { setLoading(false); }
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      toast.error('Please allow pop-ups to print');
      return;
    }
    const tableContent = printRef.current?.innerHTML || '';
    printWindow.document.write(`
      <html>
        <head>
          <title>Report - SIMS</title>
          <style>
            body { font-family: 'Inter', Arial, sans-serif; padding: 24px; color: #1a1a1a; }
            table { width: 100%; border-collapse: collapse; font-size: 14px; }
            th { background: #f5d4b8; text-align: left; padding: 12px 16px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: #3a3633; }
            td { padding: 12px 16px; font-size: 14px; color: #3a3633; border-bottom: 1px solid #f5d4b8; }
            h2 { color: #1a1a1a; font-size: 20px; margin-bottom: 8px; }
            .meta { color: #3a3633; font-size: 14px; margin-bottom: 16px; }
          </style>
        </head>
        <body>${tableContent}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 300);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-ink">Reports</h1>
          <p className="text-base text-graphite/60 mt-1.5">Daily stock reports and analytics</p>
        </div>
        <div className="flex items-center gap-4">
          <FiCalendar className="text-xl text-graphite/60" />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
            className="input-field py-2.5 px-4 w-auto" />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-b border-peach pb-0">
        <div className="flex gap-3">
          {['status', 'stockout'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-base font-medium transition-all border-b-2 -mb-[1px] ${
                activeTab === tab
                  ? 'text-rust border-rust'
                  : 'text-graphite/60 border-transparent hover:text-graphite'
              }`}>
              {tab === 'status' ? 'Daily Stock Status' : 'Daily Stock Out Report'}
            </button>
          ))}
        </div>
        <button
          onClick={handlePrint}
          className="no-print flex items-center gap-2.5 px-5 py-2.5 bg-rust text-white rounded-xl hover:bg-ember transition-all text-base font-semibold shadow-md"
        >
          <FiPrinter className="text-lg" /> Print Report
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-10 h-10 border-4 border-rust border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : activeTab === 'status' ? (
        <div className="bg-white rounded-2xl shadow-card border border-peach overflow-hidden">
          <div className="p-5 border-b border-peach flex items-center justify-between">
            <h2 className="text-xl font-bold text-ink flex items-center gap-2.5"><FiPieChart className="text-rust" /> Stock Status Report</h2>
          </div>
          <div className="overflow-x-auto" ref={activeTab === 'status' ? printRef : null}>
            <table className="w-full">
              <thead>
                <tr className="bg-peach/50">
                  <th className="table-header">#</th>
                  <th className="table-header">Spare Part</th>
                  <th className="table-header">Category</th>
                  <th className="table-header">Stored Qty</th>
                  <th className="table-header">Stock In</th>
                  <th className="table-header">Stock Out</th>
                  <th className="table-header">Remaining</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-peach">
                {stockStatus.map((item, i) => (
                  <tr key={item.sparePartId || i} className="hover:bg-rust-light/30 transition-colors">
                    <td className="table-cell text-graphite/60">{i + 1}</td>
                    <td className="table-cell font-medium">{item.sparePartName}</td>
                    <td className="table-cell"><span className="px-3 py-1.5 bg-rust-light text-rust text-sm font-medium rounded-full">{item.category}</span></td>
                    <td className="table-cell">{item.storedQuantity}</td>
                    <td className="table-cell font-medium">{item.totalStockIn}</td>
                    <td className="table-cell font-medium">{item.totalStockOut}</td>
                    <td className="table-cell font-bold text-ink">{item.remainingQuantity}</td>
                  </tr>
                ))}
                {stockStatus.length === 0 && (
                  <tr><td colSpan="7" className="text-center py-12 text-base text-graphite/60">No data for this date</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-card border border-peach overflow-hidden">
          <div className="p-5 border-b border-peach flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-ink flex items-center gap-2.5"><FiFileText className="text-rust" /> Stock Out Report</h2>
              <p className="text-sm text-graphite/60 mt-1">
                Total: {stockOutReport.totalRecords || 0} records | Value: {(stockOutReport.totalValue || 0).toLocaleString()} RWF
              </p>
            </div>
          </div>
          <div className="overflow-x-auto" ref={activeTab === 'stockout' ? printRef : null}>
            <table className="w-full">
              <thead>
                <tr className="bg-peach/50">
                  <th className="table-header">#</th>
                  <th className="table-header">Spare Part</th>
                  <th className="table-header">Qty Out</th>
                  <th className="table-header">Unit Price</th>
                  <th className="table-header">Total Price</th>
                  <th className="table-header">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-peach">
                {(stockOutReport.records || []).map((s, i) => (
                  <tr key={s._id} className="hover:bg-rust-light/30 transition-colors">
                    <td className="table-cell text-graphite/60">{i + 1}</td>
                    <td className="table-cell font-medium">{s.sparePart?.name || 'Unknown'}</td>
                    <td className="table-cell font-medium">{s.stockOutQuantity}</td>
                    <td className="table-cell">{(s.stockOutUnitPrice || 0).toLocaleString()} RWF</td>
                    <td className="table-cell font-semibold">{(s.stockOutTotalPrice || 0).toLocaleString()} RWF</td>
                    <td className="table-cell text-graphite/60">{new Date(s.stockOutDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                  </tr>
                ))}
                {(stockOutReport.records || []).length === 0 && (
                  <tr><td colSpan="6" className="text-center py-12 text-base text-graphite/60">No stock out records for this date</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
