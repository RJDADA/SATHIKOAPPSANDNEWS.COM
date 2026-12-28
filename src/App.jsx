import { useEffect, useRef, useState } from 'react'
import './App.css'

const today = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
})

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

const periods = {
  'This month': {
    comparison: 'vs last month',
    stats: [
      { label: 'Total revenue', value: 'Rs. 284,430', change: '+12.5%', tone: 'green' },
      { label: 'Total orders', value: '12,840', change: '+8.2%', tone: 'green' },
      { label: 'Active users', value: '48,295', change: '+10.1%', tone: 'green' },
      { label: 'Conversion', value: '3.62%', change: '-1.4%', tone: 'red' },
    ],
    categories: [42, 28, 18, 12],
    orderCount: '12.8k',
    chartPath: 'M0 174 C55 158 82 170 125 148 C170 125 196 135 238 112 C280 90 322 116 365 92 C410 66 448 82 486 59 C532 32 575 54 700 18',
    tooltipDate: 'December 20',
    tooltipValue: 'Rs. 24,560',
    chartPointY: 59,
    chartTicks: ['30k', '20k', '10k', '0'],
    months: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
  'Last month': {
    comparison: 'vs previous month',
    stats: [
      { label: 'Total revenue', value: 'Rs. 252,840', change: '+6.8%', tone: 'green' },
      { label: 'Total orders', value: '11,870', change: '+4.1%', tone: 'green' },
      { label: 'Active users', value: '43,860', change: '+7.3%', tone: 'green' },
      { label: 'Conversion', value: '3.67%', change: '+0.8%', tone: 'green' },
    ],
    categories: [39, 31, 17, 13],
    orderCount: '11.9k',
    chartPath: 'M0 190 C55 175 82 185 125 160 C170 143 196 152 238 124 C280 105 322 133 365 108 C410 86 448 99 486 72 C532 50 575 65 700 37',
    tooltipDate: 'November 20',
    tooltipValue: 'Rs. 21,340',
    chartPointY: 72,
    chartTicks: ['30k', '20k', '10k', '0'],
    months: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
  },
  'This quarter': {
    comparison: 'vs last quarter',
    stats: [
      { label: 'Total revenue', value: 'Rs. 812,650', change: '+15.2%', tone: 'green' },
      { label: 'Total orders', value: '36,410', change: '+9.7%', tone: 'green' },
      { label: 'Active users', value: '52,740', change: '+12.4%', tone: 'green' },
      { label: 'Conversion', value: '3.58%', change: '-0.3%', tone: 'red' },
    ],
    categories: [44, 26, 19, 11],
    orderCount: '36.4k',
    chartPath: 'M0 194 C55 185 82 167 125 170 C170 146 196 157 238 123 C280 109 322 128 365 89 C410 75 448 89 486 51 C532 42 575 34 700 12',
    tooltipDate: 'December 20',
    tooltipValue: 'Rs. 71,890',
    chartPointY: 51,
    chartTicks: ['90k', '60k', '30k', '0'],
    months: ['Oct', 'Oct', 'Nov', 'Nov', 'Dec', 'Dec', 'Dec'],
  },
}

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
  const [query, setQuery] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [googleUser, setGoogleUser] = useState(() => {
    try {
      const saved = window.localStorage.getItem('team-nepestro-google-user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })
  const searchInput = useRef(null)
  const orderCloseButton = useRef(null)
  const orderTrigger = useRef(null)
  const googleButtonRef = useRef(null)
  const data = periods[period]
  const visibleOrders = orders.filter((order) =>
    [order.id, order.customer, order.product, order.status]
      .some((value) => value.toLowerCase().includes(query.trim().toLowerCase())),
  )
  const closeOrderDetails = () => {
    setSelectedOrder(null)
    orderTrigger.current?.focus()
  }

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInput.current?.focus()
      }
      if (event.key === 'Escape') {
        setNoticeOpen(false)
        setSidebarOpen(false)
        closeOrderDetails()
      }
    }

    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  useEffect(() => {
    if (googleUser || !googleButtonRef.current) return

    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
    if (!clientId) return

    if (!document.querySelector('#google-identity-script')) {
      const script = document.createElement('script')
      script.id = 'google-identity-script'
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.defer = true
      document.head.append(script)
    }

    const initializeGoogle = () => {
      if (!window.google?.accounts?.id) return

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: ({ credential }) => {
          try {
            const payload = JSON.parse(
              decodeURIComponent(
                atob(credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))
                  .split('')
                  .map((character) => `%${character.charCodeAt(0).toString(16).padStart(2, '0')}`)
                  .join(''),
              ),
            )
            const user = {
              name: payload.name,
              email: payload.email,
              picture: payload.picture,
            }
            window.localStorage.setItem('team-nepestro-google-user', JSON.stringify(user))
            setGoogleUser(user)
          } catch {
            window.localStorage.removeItem('team-nepestro-google-user')
            setGoogleUser(null)
          }
        },
      })

      googleButtonRef.current.replaceChildren()
      window.google.accounts.id.renderButton(googleButtonRef.current, {
        type: 'standard',
        theme: 'outline',
        size: 'large',
        shape: 'pill',
        text: 'signin_with',
        width: 200,
      })
    }

    if (window.google?.accounts?.id) {
      initializeGoogle()
      return
    }

    const timer = window.setInterval(() => {
      if (window.google?.accounts?.id) {
        window.clearInterval(timer)
        initializeGoogle()
      }
    }, 100)

    return () => window.clearInterval(timer)
  }, [googleUser])

  const signOutGoogle = () => {
    window.google?.accounts?.id?.disableAutoSelect()
    window.localStorage.removeItem('team-nepestro-google-user')
    setGoogleUser(null)
  }

  useEffect(() => {
    if (selectedOrder) orderCloseButton.current?.focus()
  }, [selectedOrder])

  const createReport = () => {
    const rows = [
      ['Order', 'Customer', 'Product', 'Date', 'Amount', 'Status'],
      ...visibleOrders.map(({ id, customer, product, date, amount, status }) => [
        id, customer, product, date, amount, status,
      ]),
    ]
    const csv = rows
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
      .join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `team-nepestro-orders-${period.toLowerCase().replaceAll(' ', '-')}.csv`
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 0)
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <img className="brand-logo" src="/team-logo.svg" alt="" />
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
              type="button"
              aria-current={activeNav === item.name ? 'page' : undefined}
              onClick={() => { setActiveNav(item.name); setSidebarOpen(false) }}
            >
              <Icon name={item.icon} />
              <span>{item.name}</span>
              {item.name === 'Orders' && <span className="nav-badge">{orders.filter((order) => order.status === 'Processing').length}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button type="button" className={`nav-item ${activeNav === 'Settings' ? 'active' : ''}`} aria-current={activeNav === 'Settings' ? 'page' : undefined} onClick={() => setActiveNav('Settings')}><Icon name="settings" /><span>Settings</span></button>
          {googleUser ? (
            <div className="team-card">
              {googleUser.picture ? (
                <img className="avatar admin-avatar" src={googleUser.picture} alt="" />
              ) : (
                <div className="avatar admin-avatar">{googleUser.name?.slice(0, 2).toUpperCase() || 'TN'}</div>
              )}
              <div className="team-copy">
                <strong>{googleUser.name || 'Google account'}</strong>
                <span>{googleUser.email || 'Signed in'}</span>
              </div>
              <button type="button" className="google-signout" onClick={signOutGoogle} aria-label="Sign out">Log out</button>
            </div>
          ) : (
            <div className="google-login">
              <div ref={googleButtonRef} className="google-button" aria-label="Sign in with Google" />
              {!import.meta.env.VITE_GOOGLE_CLIENT_ID && (
                <span className="google-config-note">Google login needs VITE_GOOGLE_CLIENT_ID</span>
              )}
            </div>
          )}
        </div>
      </aside>

      {sidebarOpen && <button className="sidebar-overlay" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <button type="button" className="menu-button" aria-label="Open navigation" aria-expanded={sidebarOpen} onClick={() => setSidebarOpen(true)}><Icon name="menu" /></button>
          <div className="search-box">
            <Icon name="search" size={18} />
            <input ref={searchInput} aria-label="Search orders" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search orders..." />
            <kbd>⌘ K</kbd>
          </div>
          <div className="topbar-actions">
            <div className="notice-wrap">
              <button type="button" className="icon-button" aria-label="Notifications" aria-expanded={noticeOpen} onClick={() => setNoticeOpen(!noticeOpen)}>
                <Icon name="bell" />
                <span className="notification-dot" />
              </button>
              {noticeOpen && (
                <div className="notice-popover">
                  <strong>Notifications</strong>
                  <p>{orders.filter((order) => order.status === 'Processing').length} order is currently processing.</p>
                </div>
              )}
            </div>
            <div className="top-avatar">RK</div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">{today}</p>
              <h1>{activeNav === 'Overview' ? 'Good morning, Rohan' : activeNav}</h1>
            </div>
            <div className="heading-actions">
              <select value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Reporting period">
                <option>This month</option>
                <option>Last month</option>
                <option>This quarter</option>
              </select>
              <button type="button" className="primary-button" onClick={createReport}>Download report</button>
            </div>
          </div>

          {(activeNav === 'Overview' || activeNav === 'Analytics') && <section className="stats-grid" aria-label="Key metrics">
            {data.stats.map((stat) => (
              <article className="stat-card" key={stat.label}>
                <div className="stat-top">
                  <span>{stat.label}</span>
                </div>
                <strong className="stat-value">{stat.value}</strong>
                <div className="stat-change">
                  <span className={stat.tone}>{stat.change}</span>
                  <span>{data.comparison}</span>
                </div>
              </article>
            ))}
          </section>}

          {(activeNav === 'Overview' || activeNav === 'Analytics') && <section className="dashboard-grid">
            <article className="panel revenue-panel">
              <div className="panel-heading">
                <div>
                  <p className="panel-label">Revenue overview</p>
                  <div className="revenue-total">Rs. 284,430 <span>+12.5%</span></div>
                </div>
                <span className="period-caption">{period}</span>
              </div>
              <div className="chart" role="img" aria-label="Revenue chart trending upward">
                <div className="chart-y-axis">{data.chartTicks.map((tick) => <span key={tick}>{tick}</span>)}</div>
                <div className="chart-area">
                  <div className="grid-lines"><i/><i/><i/><i/></div>
                  <svg viewBox="0 0 700 220" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#6d5dfc" stopOpacity=".22"/>
                        <stop offset="100%" stopColor="#6d5dfc" stopOpacity=".02"/>
                      </linearGradient>
                    </defs>
                    <path className="area" d={`${data.chartPath} L700 220 L0 220 Z`}/>
                    <path className="line" d={data.chartPath}/>
                    <circle cx="486" cy={data.chartPointY} r="5" className="chart-point"/>
                  </svg>
                  <div className="chart-tooltip"><span>{data.tooltipDate}</span><strong>{data.tooltipValue}</strong></div>
                  <div className="chart-x-axis">{data.months.map((month, index) => <span key={`${month}-${index}`}>{month}</span>)}</div>
                </div>
              </div>
            </article>

            <article className="panel category-panel">
              <div className="panel-heading">
                <p className="panel-label">Sales by category</p>
                <span className="period-caption">{period}</span>
              </div>
              <div className="donut-wrap">
                <div className="donut" style={{ background: `conic-gradient(#6756ea 0 ${data.categories[0]}%, #f6aa63 ${data.categories[0]}% ${data.categories[0] + data.categories[1]}%, #64aee9 ${data.categories[0] + data.categories[1]}% ${data.categories[0] + data.categories[1] + data.categories[2]}%, #dadbe4 ${data.categories[0] + data.categories[1] + data.categories[2]}% 100%)` }}><div><strong>{data.orderCount}</strong><span>Orders</span></div></div>
              </div>
              <div className="category-list">
                {['Clothing', 'Accessories', 'Footwear', 'Other'].map((category, index) => (
                  <div key={category}><span><i className={`dot ${['purple', 'orange', 'blue', 'gray'][index]}`}/>{category}</span><strong>{data.categories[index]}%</strong></div>
                ))}
              </div>
            </article>
          </section>}

          {(activeNav === 'Overview' || activeNav === 'Orders') && <section className="panel orders-panel">
            <div className="panel-heading orders-heading">
              <div>
                <p className="panel-label">{activeNav === 'Orders' ? 'Orders' : 'Recent orders'}</p>
                <span className="order-count">{visibleOrders.length} {visibleOrders.length === 1 ? 'order' : 'orders'}</span>
              </div>
              {activeNav === 'Overview' && <button type="button" className="view-button" onClick={() => setActiveNav('Orders')}>View all <Icon name="arrow" size={16}/></button>}
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Order</th><th>Customer</th><th>Product</th><th>Date</th><th>Amount</th><th>Status</th><th></th></tr></thead>
                <tbody>
                  {visibleOrders.map((order) => (
                    <tr key={order.id}>
                      <td><strong>{order.id}</strong></td>
                      <td><div className="customer"><span className="avatar">{order.initials}</span>{order.customer}</div></td>
                      <td>{order.product}</td>
                      <td>{order.date}</td>
                      <td><strong>{order.amount}</strong></td>
                      <td><span className={`status ${order.status.toLowerCase()}`}><i/> {order.status}</span></td>
                      <td><button type="button" className="row-arrow" aria-label={`Open ${order.id}`} onClick={(event) => { orderTrigger.current = event.currentTarget; setSelectedOrder(order) }}><Icon name="chevron" size={16}/></button></td>
                    </tr>
                  ))}
                  {visibleOrders.length === 0 && <tr><td colSpan="7" className="empty-table">No orders match “{query}”.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>}

          {['Customers', 'Products', 'Marketing', 'Settings'].includes(activeNav) && (
            <section className="panel empty-state">
              <div className="empty-state-icon"><Icon name={navItems.find((item) => item.name === activeNav)?.icon ?? 'settings'} size={24}/></div>
              <h2>{activeNav} data isn’t connected yet</h2>
              <p>This dashboard is using sample order data. Connect a data source to manage {activeNav.toLowerCase()} here.</p>
              <button type="button" className="primary-button" onClick={() => setActiveNav('Overview')}>Back to overview</button>
            </section>
          )}
        </div>
      </main>
      {selectedOrder && (
        <div className="modal-backdrop" role="presentation" onClick={closeOrderDetails}>
          <section className="order-modal" role="dialog" aria-modal="true" aria-labelledby="order-modal-title" onClick={(event) => event.stopPropagation()}>
            <div className="panel-heading"><h2 id="order-modal-title">{selectedOrder.id}</h2><button ref={orderCloseButton} type="button" className="modal-close" aria-label="Close order details" onClick={closeOrderDetails}>×</button></div>
            <dl>
              <div><dt>Customer</dt><dd>{selectedOrder.customer}</dd></div>
              <div><dt>Product</dt><dd>{selectedOrder.product}</dd></div>
              <div><dt>Date</dt><dd>{selectedOrder.date}</dd></div>
              <div><dt>Amount</dt><dd>{selectedOrder.amount}</dd></div>
              <div><dt>Status</dt><dd>{selectedOrder.status}</dd></div>
            </dl>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
