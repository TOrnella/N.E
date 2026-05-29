import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getStockIn, getStockOut } from "../api/api";

export default function Reports() {
  const [stockIn, setStockIn] = useState([]);
  const [stockOut, setStockOut] = useState([]);
  const [filteredStockIn, setFilteredStockIn] = useState([]);
  const [filteredStockOut, setFilteredStockOut] = useState([]);
  const [selectedDateRange, setSelectedDateRange] = useState("today");

  const load = async () => {
    const [inRes, outRes] = await Promise.all([getStockIn(), getStockOut()]);
    setStockIn(inRes.data);
    setStockOut(outRes.data);
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    filterDataByDateRange();
  }, [stockIn, stockOut, selectedDateRange]);

  const filterDataByDateRange = () => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let startDate, endDate;

    switch (selectedDateRange) {
      case "today":
        startDate = today;
        endDate = new Date(today.getTime() + 24 * 60 * 60 * 1000);
        break;
      case "21-27":
        startDate = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        endDate = new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000);
        break;
      case "14-20":
        startDate = new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000);
        endDate = new Date(today.getTime() - 8 * 24 * 60 * 60 * 1000);
        break;
      case "7-13":
        startDate = new Date(today.getTime() - 21 * 24 * 60 * 60 * 1000);
        endDate = new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = new Date(0);
        endDate = new Date();
    }

    const filterByDate = (data, dateField) => {
      return data.filter(item => {
        const itemDate = new Date(item[dateField]);
        return itemDate >= startDate && itemDate < endDate;
      });
    };

    setFilteredStockIn(filterByDate(stockIn, 'stockInDate'));
    setFilteredStockOut(filterByDate(stockOut, 'stockOutDate'));
  };

  const totalIn = filteredStockIn.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const totalOut = filteredStockOut.reduce((sum, item) => sum + Number(item.quantity || 0), 0);

  const getDateRangeLabel = () => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    switch (selectedDateRange) {
      case "today":
        return `Daily Report - ${today.toLocaleDateString()}`;
      case "21-27":
        const day21 = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        const day27 = new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000);
        return `${day21.toLocaleDateString()} - ${day27.toLocaleDateString()}`;
      case "14-20":
        const day14 = new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000);
        const day20 = new Date(today.getTime() - 8 * 24 * 60 * 60 * 1000);
        return `${day14.toLocaleDateString()} - ${day20.toLocaleDateString()}`;
      case "7-13":
        const day7 = new Date(today.getTime() - 21 * 24 * 60 * 60 * 1000);
        const day13 = new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000);
        return `${day7.toLocaleDateString()} - ${day13.toLocaleDateString()}`;
      default:
        return "All Time";
    }
  };

  return (
    <div className="app-shell">
      <div className="page-container">
        <Navbar />

        <section className="mt-5 glass-panel rounded-[32px] p-6 sm:p-8">
          <div className="page-hero">
            <div>
              <span className="kicker !bg-[#f7dbc7] !text-[#8e3d17] !border-[#efc5a8]">Reports</span>
              <h2 className="page-title mt-4">Readable movement history with a stronger presentation</h2>
              <p className="page-subtitle">
                Review inbound and outbound activity through clean tables, responsive cards, and quick summary signals.
              </p>
            </div>
            <div className="muted-chip">{getDateRangeLabel()}</div>
          </div>

          <div className="mt-6">
            <label className="field-label">Select Date Range</label>
            <select
              className="input-shell max-w-xs"
              value={selectedDateRange}
              onChange={(e) => setSelectedDateRange(e.target.value)}
            >
              <option value="today">Today ({new Date().toLocaleDateString()})</option>
              <option value="21-27">Last 7 days (21-27)</option>
              <option value="14-20">Previous week (14-20)</option>
              <option value="7-13">Week before (7-13)</option>
            </select>
          </div>

          {/* <div className="stats-grid mt-8">
            <article className="stat-card glass-panel delay-1 rounded-[28px]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6f6559]">Stock In Volume</p>
              <p className="stat-value text-[#0f766e]">{totalIn}</p>
              <p className="mt-3 text-sm text-[#6f6559]">Total quantity recorded across incoming transactions.</p>
            </article>
            <article className="stat-card glass-panel delay-2 rounded-[28px]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6f6559]">Stock Out Volume</p>
              <p className="stat-value text-[#8e3d17]">{totalOut}</p>
              <p className="mt-3 text-sm text-[#6f6559]">Total quantity issued out of the inventory workflow.</p>
            </article>
            <article className="stat-card glass-panel delay-3 rounded-[28px]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6f6559]">Movement Balance</p>
              <p className="stat-value text-[#1d1b19]">{totalIn - totalOut}</p>
              <p className="mt-3 text-sm text-[#6f6559]">Net movement based on recorded stock-in and stock-out totals.</p>
            </article>
          </div> */}
        </section>

        <section className="grid gap-5 mt-5 ">
          <article className="surface-card glass-panel delay-2">
            <div className="page-hero !mb-4">
              <div>
                <h3 className="text-2xl font-bold text-[#1d1b19]">Stock in history</h3>
                <p className="page-subtitle !mt-2">Incoming movements, quantities, and recorded dates.</p>
              </div>
              <span className="status-chip in">Inbound</span>
            </div>

            <div className="data-table-wrap">
              <div className="data-table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Spare Part</th>
                      <th>Quantity</th>
                      <th>Supplier</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStockIn.length ? (
                      filteredStockIn.map((item) => (
                        <tr key={item._id}>
                          <td className="font-semibold text-[#1d1b19]">{item.sparePartId?.name || "Unknown part"}</td>
                          <td><span className="status-chip in">+{item.quantity}</span></td>
                          <td>{item.supplier}</td>
                          <td>{new Date(item.stockInDate).toLocaleDateString()}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="empty-state">No stock-in history available for selected period.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </article>

          <article className="surface-card glass-panel delay-3">
            <div className="page-hero !mb-4">
              <div>
                <h3 className="text-2xl font-bold text-[#1d1b19]">Stock out history</h3>
                <p className="page-subtitle !mt-2">Outgoing movements, quantities, and recorded dates.</p>
              </div>
              <span className="status-chip out">Outbound</span>
            </div>

            <div className="data-table-wrap">
              <div className="data-table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Spare Part</th>
                      <th>Quantity</th>
                      <th>Issued To</th>
                      <th>Total Price</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStockOut.length ? (
                      filteredStockOut.map((item) => (
                        <tr key={item._id}>
                          <td className="font-semibold text-[#1d1b19]">{item.sparePartId?.name || "Unknown part"}</td>
                          <td><span className="status-chip out">-{item.quantity}</span></td>
                          <td>{item.issuedTo}</td>
                          <td className="font-semibold text-[#8e3d17]">{Number(item.stockOutTotalPrice || 0).toLocaleString()}</td>
                          <td>{new Date(item.stockOutDate).toLocaleDateString()}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="empty-state">No stock-out history available for selected period.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}
