import { useState } from 'react'
import './App.css'

const Icon = ({ name, size = 20 }) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    cart: <><circle cx="9" cy="20" r="1"/><circle cx="19" cy="20" r="1"/><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 8H6"/></>,
    box: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></>,
    chart: <><path d="M3 3v18h18"/><path d="m7 16 4-5 4 3 5-7"/></>,
    megaphone: <><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.2 13 21H8l-1.3-6"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-1.42 1.42-.06-.06A1.65 1.65 0 0 0 16.5 18a1.65 1.65 0 0 0-1 .6V19a1.65 1.65 0 0 0-1.5 1.5h-2A1.65 1.65 0 0 0 10.5 19v-.1a1.65 1.65 0 0 0-1-.6 1.65 1.65 0 0 0-1.82.33l-.06.06-1.42-1.42.06-.06A1.65 1.65 0 0 0 6.6 15a1.65 1.65 0 0 0-.6-1H5a1.65 1.65 0 0 0-1.5-1.5v-2A1.65 1.65 0 0 0 5 9.5h.1a1.65 1.65 0 0 0 .6-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06L6.73 5.2l.06.06A1.65 1.65 0 0 0 8.6 5a1.65 1.65 0 0 0 1-.6V4a1.65 1.65 0 0 0 1.5-1.5h2A1.65 1.65 0 0 0 14.5 4v.1a1.65 1.65 0 0 0 1 .6 1.65 1.65 0 0 0 1.82-.33l.06-.06 1.42 1.42-.06.06A1.65 1.65 0 0 0 18.4 7.5a1.65 1.65 0 0 0 .6 1h1a1.65 1.65 0 0 0 1.5 1.5v2A1.65 1.65 0 0 0 20 13.5h-.1a1.65 1.65 0 0 0-.5 1.5z"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

const navItems = [
  { name: 'Overview', icon: 'grid' },
  { name: 'Customers', icon: 'users' },
  { name: 'Orders', icon: 'cart' },
  { name: 'Products', icon: 'box' },
  { name: 'Analytics', icon: 'chart' },
  { name: 'Marketing', icon: 'megaphone' },
]

const stats = [
  { label: 'Total revenue', value: 'Rs. 284,430', change: '+12.5%', tone: 'green' },
  { label: 'Total orders', value: '12,840', change: '+8.2%', tone: 'green' },
  { label: 'Active users', value: '48,295', change: '+10.1%', tone: 'green' },
  { label: 'Conversion', value: '3.62%', change: '-1.4%', tone: 'red' },
]

const orders = [
  { id: '#ORD-7842', customer: 'Aarav Sharma', initials: 'AS', product: 'Classic Wool Jacket', date: 'Dec 28, 2026', amount: 'Rs. 4,820', status: 'Completed' },
  { id: '#ORD-7841', customer: 'Sita Gurung', initials: 'SG', product: 'Leather Handbag', date: 'Dec 28, 2026', amount: 'Rs. 6,450', status: 'Processing' },
  { id: '#ORD-7840', customer: 'Kabir Thapa', initials: 'KT', product: 'Running Sneakers', date: 'Dec 27, 2026', amount: 'Rs. 3,290', status: 'Shipped' },
  { id: '#ORD-7839', customer: 'Maya Rai', initials: 'MR', product: 'Cotton Overshirt', date: 'Dec 27, 2026', amount: 'Rs. 2,180', status: 'Completed' },
]

function App() {
  const [activeNav, setActiveNav] = useState('Overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [period, setPeriod] = useState('This month')
  const [noticeOpen, setNoticeOpen] = useState(false)

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">T</div>
          <div>
            <strong>Team Nepestro</strong>
            <span>Admin Console</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="Main navigation">
          <p className="nav-label">Workspace</p>
          {navItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${activeNav === item.name ? 'active' : ''}`}
              onClick={() => { setActiveNav(item.name); setSidebarOpen(false) }}
            >
              <Icon name={item.icon} />
              <span>{item.name}</span>
              {item.name === 'Orders' && <span className="nav-badge">8</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item"><Icon name="settings" /><span>Settings</span></button>
          <div className="team-card">
            <div className="avatar admin-avatar">RK</div>
            <div className="team-copy">
              <strong>Rohan K.</strong>
              <span>Administrator</span>
            </div>
            <button className="more-button" aria-label="Open account menu">•••</button>
          </div>
        </div>
      </aside>

      {sidebarOpen && <button className="sidebar-overlay" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <button className="menu-button" aria-label="Open navigation" onClick={() => setSidebarOpen(true)}><Icon name="menu" /></button>
          <div className="search-box">
            <Icon name="search" size={18} />
            <input aria-label="Search" placeholder="Search anything..." />
            <kbd>⌘ K</kbd>
          </div>
          <div className="topbar-actions">
            <div className="notice-wrap">
              <button className="icon-button" aria-label="Notifications" onClick={() => setNoticeOpen(!noticeOpen)}>
                <Icon name="bell" />
                <span className="notification-dot" />
              </button>
              {noticeOpen && (
                <div className="notice-popover">
                  <strong>Notifications</strong>
                  <p>8 new orders need your attention.</p>
                </div>
              )}
            </div>
            <div className="top-avatar">RK</div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">Monday, December 28</p>
              <h1>Good morning, Rohan</h1>
            </div>
            <div className="heading-actions">
              <select value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Reporting period">
                <option>This month</option>
                <option>Last month</option>
                <option>This quarter</option>
              </select>
              <button className="primary-button">Create report</button>
            </div>
          </div>

          <section className="stats-grid" aria-label="Key metrics">
            {stats.map((stat) => (
              <article className="stat-card" key={stat.label}>
                <div className="stat-top">
                  <span>{stat.label}</span>
                  <button aria-label={`More options for ${stat.label}`}>•••</button>
                </div>
                <strong className="stat-value">{stat.value}</strong>
                <div className="stat-change">
                  <span className={stat.tone}>{stat.change}</span>
                  <span>vs last month</span>
                </div>
              </article>
            ))}
          </section>

          <section className="dashboard-grid">
            <article className="panel revenue-panel">
              <div className="panel-heading">
                <div>
                  <p className="panel-label">Revenue overview</p>
                  <div className="revenue-total">Rs. 284,430 <span>+12.5%</span></div>
                </div>
                <button className="period-button">Monthly <span>⌄</span></button>
              </div>
              <div className="chart" role="img" aria-label="Revenue chart trending upward">
                <div className="chart-y-axis"><span>30k</span><span>20k</span><span>10k</span><span>0</span></div>
                <div className="chart-area">
                  <div className="grid-lines"><i/><i/><i/><i/></div>
                  <svg viewBox="0 0 700 220" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#6d5dfc" stopOpacity=".22"/>
                        <stop offset="100%" stopColor="#6d5dfc" stopOpacity=".02"/>
                      </linearGradient>
                    </defs>
                    <path className="area" d="M0 174 C55 158 82 170 125 148 C170 125 196 135 238 112 C280 90 322 116 365 92 C410 66 448 82 486 59 C532 32 575 54 700 18 L700 220 L0 220 Z"/>
                    <path className="line" d="M0 174 C55 158 82 170 125 148 C170 125 196 135 238 112 C280 90 322 116 365 92 C410 66 448 82 486 59 C532 32 575 54 700 18"/>
                    <circle cx="486" cy="59" r="5" className="chart-point"/>
                  </svg>
                  <div className="chart-tooltip"><span>December 20</span><strong>Rs. 24,560</strong></div>
                  <div className="chart-x-axis"><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
                </div>
              </div>
            </article>

            <article className="panel category-panel">
              <div className="panel-heading">
                <p className="panel-label">Sales by category</p>
                <button className="period-button">This month <span>⌄</span></button>
              </div>
              <div className="donut-wrap">
                <div className="donut"><div><strong>12.8k</strong><span>Orders</span></div></div>
              </div>
              <div className="category-list">
                <div><span><i className="dot purple"/>Clothing</span><strong>42%</strong></div>
                <div><span><i className="dot orange"/>Accessories</span><strong>28%</strong></div>
                <div><span><i className="dot blue"/>Footwear</span><strong>18%</strong></div>
                <div><span><i className="dot gray"/>Other</span><strong>12%</strong></div>
              </div>
            </article>
          </section>

          <section className="panel orders-panel">
            <div className="panel-heading orders-heading">
              <div>
                <p className="panel-label">Recent orders</p>
                <span className="order-count">248 orders</span>
              </div>
              <button className="view-button">View all <Icon name="arrow" size={16}/></button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Order</th><th>Customer</th><th>Product</th><th>Date</th><th>Amount</th><th>Status</th><th></th></tr></thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td><strong>{order.id}</strong></td>
                      <td><div className="customer"><span className="avatar">{order.initials}</span>{order.customer}</div></td>
                      <td>{order.product}</td>
                      <td>{order.date}</td>
                      <td><strong>{order.amount}</strong></td>
                      <td><span className={`status ${order.status.toLowerCase()}`}><i/> {order.status}</span></td>
                      <td><button className="row-arrow" aria-label={`Open ${order.id}`}><Icon name="chevron" size={16}/></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
