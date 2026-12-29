import Link from "next/link";
import Sidebar from "./components/Sidebar";

const stats = [
  ["Total revenue", "$128,540", "+12.5%", "blue"],
  ["Total orders", "1,248", "+8.2%", "green"],
  ["Customers", "842", "+5.7%", "orange"],
  ["Low stock", "18", "-3.1%", "red"],
];

const orders = [
  ["#ORD-1048", "Northstar Labs", "$4,250", "Shipped", "Dec 28"],
  ["#ORD-1047", "Meridian Co.", "$2,810", "Processing", "Dec 28"],
  ["#ORD-1046", "Vertex Systems", "$6,120", "Delivered", "Dec 27"],
  ["#ORD-1045", "Brightline Inc.", "$1,940", "Pending", "Dec 27"],
];

export default function Home() {
  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main">
        <header className="topbar">
          <div><p className="eyebrow">Workspace</p><h1>Overview</h1></div>
          <div className="top-actions">
            <label className="search"><span aria-hidden="true">⌕</span><input placeholder="Search..." /></label>
            <button className="icon-button" aria-label="Notifications">●</button>
            <Link className="primary-button" href="/sales">+ Add new</Link>
          </div>
        </header>

        <section className="stats-grid">
          {stats.map(([label, value, change, chart]) => (
            <article className="stat-card" key={label}>
              <div className="stat-head"><span>{label}</span><button aria-label={`${label} options`}>•••</button></div>
              <div className="stat-body"><strong>{value}</strong><span className={change.startsWith("+") ? "positive" : "negative"}>{change}</span></div>
              <div className={`sparkline ${chart}`}><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </article>
          ))}
        </section>

        <section className="content-grid">
          <article className="panel revenue-panel">
            <div className="panel-head"><div><h2>Revenue overview</h2><p>Monthly performance</p></div><select aria-label="Revenue period"><option>Last 6 months</option></select></div>
            <div className="chart-area">
              <div className="y-labels"><span>$40k</span><span>$30k</span><span>$20k</span><span>$10k</span><span>$0</span></div>
              <div className="bar-chart">
                {[62, 78, 68, 88, 74, 96].map((height, i) => (
                  <div className="bar-column" key={i}><div className="bars"><i style={{ height: `${height}%` }} /><b style={{ height: `${Math.max(35, height - 18)}%` }} /></div><span>{["Jul","Aug","Sep","Oct","Nov","Dec"][i]}</span></div>
                ))}
              </div>
            </div>
          </article>

          <article className="panel stock-panel">
            <div className="panel-head"><div><h2>Inventory status</h2><p>Stock levels</p></div><Link className="text-button" href="/inventory">View report</Link></div>
            <div className="stock-list">
              {[["In stock","68%", "blue"],["Low stock","22%", "orange"],["Out of stock","10%", "red"]].map(([label, value, color]) => (
                <div className="stock-row" key={label}><div><span className={`dot ${color}`} /><strong>{label}</strong></div><b>{value}</b></div>
              ))}
            </div>
            <div className="progress-ring"><div><strong>68%</strong><span>Available</span></div></div>
          </article>
        </section>

        <section className="panel orders-panel">
          <div className="panel-head"><div><h2>Recent orders</h2><p>Latest customer transactions</p></div><Link className="text-button" href="/sales">View all</Link></div>
          <div className="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead><tbody>
            {orders.map(([order, customer, amount, status, date]) => (
              <tr key={order}><td><strong>{order}</strong></td><td>{customer}</td><td>{amount}</td><td><span className={`status ${status.toLowerCase()}`}>{status}</span></td><td>{date}</td></tr>
            ))}
          </tbody></table></div>
        </section>
      </main>
    </div>
  );
}
