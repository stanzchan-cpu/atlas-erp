const navItems = [
  ["grid", "Overview"], ["cart", "Sales"], ["box", "Inventory"],
  ["truck", "Purchasing"], ["users", "Customers"], ["wallet", "Accounting"],
];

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

function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
    cart: "M3 3h2l2.4 11h9.8l2.4-7H6 M9 18h.01 M17 18h.01",
    box: "M3 7l9-4 9 4-9 4z M3 7v10l9 4 9-4V7 M12 11v10",
    truck: "M3 6h11v10H3z M14 10h4l3 3v3h-7z M7 19h.01 M17 19h.01",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
    wallet: "M20 7V5H4a2 2 0 0 0 0 4h16v10H4a2 2 0 0 1-2-2V7 M16 14h.01",
  };
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name].split(" M").map((part, i) => <path key={i} d={i === 0 ? part : `M${part}`} />)}
    </svg>
  );
}

export default function Home() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">A</span><span>Atlas</span></div>
        <nav className="nav">
          {navItems.map(([icon, label]) => (
            <button className={`nav-item ${label === "Overview" ? "active" : ""}`} key={label}>
              <Icon name={icon} /><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><Icon name="users" /><span>Team</span></button>
          <button className="nav-item"><Icon name="grid" /><span>Settings</span></button>
          <div className="profile"><div className="avatar">JD</div><div><strong>Jordan Diaz</strong><small>Administrator</small></div></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><p className="eyebrow">Workspace</p><h1>Overview</h1></div>
          <div className="top-actions">
            <label className="search"><span aria-hidden="true">⌕</span><input placeholder="Search..." /></label>
            <button className="icon-button" aria-label="Notifications">●</button>
            <button className="primary-button">+ Add new</button>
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
            <div className="panel-head"><div><h2>Inventory status</h2><p>Stock levels</p></div><button className="text-button">View report</button></div>
            <div className="stock-list">
              {[["In stock","68%", "blue"],["Low stock","22%", "orange"],["Out of stock","10%", "red"]].map(([label, value, color]) => (
                <div className="stock-row" key={label}><div><span className={`dot ${color}`} /><strong>{label}</strong></div><b>{value}</b></div>
              ))}
            </div>
            <div className="progress-ring"><div><strong>68%</strong><span>Available</span></div></div>
          </article>
        </section>

        <section className="panel orders-panel">
          <div className="panel-head"><div><h2>Recent orders</h2><p>Latest customer transactions</p></div><button className="text-button">View all</button></div>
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
