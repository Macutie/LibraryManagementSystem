import { useState } from 'react';
import './AdminDashboard.css';

/* ─── Inline SVG icon helper ────────────────────────────── */
function Icon({ name, size = 18 }) {
  const paths = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    book: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </>
    ),
    exchange: (
      <>
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      </>
    ),
    people: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    bar: (
      <>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </>
    ),
    plus: (
      <>
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </>
    ),
    logout: (
      <>
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </>
    ),
    dots: (
      <>
        <circle cx="12" cy="5" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="12" cy="19" r="1.2" fill="currentColor" stroke="none" />
      </>
    ),
    warning: (
      <>
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </>
    ),
    person: (
      <>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
    library: (
      <>
        <rect x="2" y="3" width="6" height="18" rx="1" />
        <rect x="9" y="8" width="6" height="13" rx="1" />
        <rect x="16" y="5" width="6" height="16" rx="1" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

/* ─── Data ──────────────────────────────────────────────── */
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard',   icon: 'grid',     section: 'OVERVIEW'  },
  { id: 'catalog',   label: 'Book Catalog', icon: 'book',    section: 'OVERVIEW'  },
  { id: 'loans',     label: 'Loans',        icon: 'exchange', section: 'OVERVIEW'  },
  { id: 'members',   label: 'Members',      icon: 'people',   section: 'OVERVIEW'  },
  { id: 'reports',   label: 'Reports',      icon: 'bar',      section: 'OVERVIEW'  },
  { id: 'prefs',     label: 'Preferences',  icon: 'settings', section: 'SETTINGS'  },
];

const STATS = [
  { label: 'Total Books Borrowed', value: 50,  icon: 'book',     bg: '#ede9f8', iconColor: '#4c2cdb' },
  { label: 'Active Loans',         value: 30,  icon: 'exchange', bg: '#e0e7ff', iconColor: '#4c2cdb' },
  { label: 'Overdue Items',        value: 3,   icon: 'warning',  bg: '#fff7ed', iconColor: '#f97316', valueColor: '#ef4444' },
  { label: 'Total Members',        value: 100, icon: 'person',   bg: '#d1fae5', iconColor: '#10b981' },
];

const MONTHLY_DATA = [
  { label: 'MONTH 1', borrowed: 108, returned: 82 },
  { label: 'MONTH 2', borrowed: 115, returned: 78 },
  { label: 'MONTH 3', borrowed: 92,  returned: 96 },
  { label: 'MONTH 4', borrowed: 82,  returned: 108 },
  { label: 'LATEST',  borrowed: 148, returned: 24  },
];

const CATEGORIES = [
  { label: 'CEAS', value: 31, color: '#1a0a5e' },
  { label: 'CCS',  value: 15, color: '#f97316' },
  { label: 'CAHS', value: 13, color: '#dc2626' },
  { label: 'CBA',  value: 24, color: '#eab308' },
  { label: 'CHTM', value: 17, color: '#ec4899' },
];

const LOANS = [
  {
    title: 'Introduction to Algorithms',
    member: 'Johnathan Smith',
    loanDate: 'Jan 30, 2026',
    dueDate: 'Feb 5, 2026',
    status: 'Active',
  },
  {
    title: 'Modern Operating Systems',
    member: 'Maria Santos',
    loanDate: 'Jan 31, 2026',
    dueDate: 'Feb 7, 2026',
    status: 'Active',
  },
  {
    title: 'Clean Code',
    member: 'Jose Reyes',
    loanDate: 'Jan 28, 2026',
    dueDate: 'Feb 3, 2026',
    status: 'Overdue',
  },
  {
    title: 'The Pragmatic Programmer',
    member: 'Anna Cruz',
    loanDate: 'Feb 1, 2026',
    dueDate: 'Feb 8, 2026',
    status: 'Active',
  },
];

/* ─── Bar Chart ─────────────────────────────────────────── */
function BarChart({ data }) {
  const MAX_H = 210;
  const maxTotal = Math.max(...data.map((d) => d.borrowed + d.returned));

  return (
    <div className="ad-bar-chart">
      {data.map((item, i) => {
        const total    = item.borrowed + item.returned;
        const totalH   = (total / maxTotal) * MAX_H;
        const retH     = (item.returned / total) * totalH;
        const borH     = totalH - retH;
        return (
          <div key={i} className="ad-bar-group">
            <div className="ad-bar-track" style={{ height: MAX_H }}>
              <div className="ad-bar-stack" style={{ height: totalH }}>
                <div className="ad-bar-ret"  style={{ height: retH }} />
                <div className="ad-bar-bor"  style={{ height: borH }} />
              </div>
            </div>
            <span className="ad-bar-label">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Donut Chart ───────────────────────────────────────── */
function DonutChart({ data }) {
  let cum = 0;
  const stops = data
    .map((d) => {
      const s = cum;
      cum += d.value;
      return `${d.color} ${s}% ${cum}%`;
    })
    .join(', ');

  return (
    <div className="ad-donut-wrap">
      <div
        className="ad-donut"
        style={{ background: `conic-gradient(${stops})` }}
      >
        <div className="ad-donut-hole">
          <span className="ad-donut-total-lbl">Total</span>
          <span className="ad-donut-pct">100%</span>
        </div>
      </div>

      <div className="ad-donut-legend">
        {data.map((d, i) => (
          <div key={i} className="ad-legend-row">
            <span className="ad-legend-dot" style={{ background: d.color }} />
            <span className="ad-legend-txt">
              {d.label}: {d.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Component ────────────────────────────────────── */
function AdminDashboard({ onLogout, onNavigate }) {
  const [activeNav, setActiveNav]     = useState('dashboard');
  const [topSearch,  setTopSearch]    = useState('');
  const [innerSearch, setInnerSearch] = useState('');

  return (
    <div className="ad-layout">

      {/* ══ Sidebar ══ */}
      <aside className="ad-sidebar">
        {/* Brand */}
        <div className="ad-brand">
          <span className="ad-brand-icon">
            <Icon name="library" size={19} />
          </span>
          <span className="ad-brand-text">Library Admin</span>
        </div>

        {/* Nav */}
        <nav className="ad-nav">
          {['OVERVIEW', 'SETTINGS'].map((section) => (
            <div key={section}>
              <p className="ad-nav-section">{section}</p>
              {NAV_ITEMS.filter((n) => n.section === section).map((item) => (
                <button
                  key={item.id}
                  id={`ad-nav-${item.id}`}
                  className={`ad-nav-item${activeNav === item.id ? ' active' : ''}`}
                  onClick={() => {
                    setActiveNav(item.id);
                    if (onNavigate) onNavigate(item.id);
                  }}
                >
                  <Icon name={item.icon} size={16} />
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>

        {/* User footer */}
        <div className="ad-sidebar-user">
          <div className="ad-avatar">M</div>
          <div className="ad-user-info">
            <span className="ad-user-name">Mac the Librarian</span>
            <span className="ad-user-role">Administrator</span>
          </div>
          <button
            className="ad-logout"
            title="Logout"
            onClick={onLogout}
            id="ad-logout-btn"
          >
            <Icon name="logout" size={16} />
          </button>
        </div>
      </aside>

      {/* ══ Main ══ */}
      <div className="ad-main">

        {/* Top search bar */}
        <div className="ad-topbar">
          <div className="ad-topbar-search">
            <Icon name="search" size={14} />
            <input
              id="ad-top-search"
              type="text"
              placeholder="Search books, members, or loan IDs..."
              value={topSearch}
              onChange={(e) => setTopSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Scrollable content */}
        <div className="ad-content">

          {/* Page header */}
          <div className="ad-page-header">
            <div>
              <h1 className="ad-page-title">Library Dashboard</h1>
              <p className="ad-page-sub">
                Welcome back. Here is what's happening with your library today.
              </p>
            </div>
            <div className="ad-header-actions">
              <button className="ad-btn-period" id="ad-period-btn">
                <Icon name="calendar" size={14} />
                Last 30 Days
              </button>
              <button className="ad-btn-new" id="ad-new-entry-btn">
                <Icon name="plus" size={14} />
                New Entry
              </button>
            </div>
          </div>

          {/* Stats cards */}
          <div className="ad-stats-grid">
            {STATS.map((s, i) => (
              <div key={i} className="ad-stat-card">
                <div
                  className="ad-stat-icon"
                  style={{ background: s.bg, color: s.iconColor }}
                >
                  <Icon name={s.icon} size={22} />
                </div>
                <div className="ad-stat-text">
                  <p className="ad-stat-label">{s.label}</p>
                  <p
                    className="ad-stat-value"
                    style={s.valueColor ? { color: s.valueColor } : {}}
                  >
                    {s.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Inner search */}
          <div className="ad-inner-search">
            <Icon name="search" size={14} />
            <input
              id="ad-inner-search"
              type="text"
              placeholder="Search books, members, or loan IDs..."
              value={innerSearch}
              onChange={(e) => setInnerSearch(e.target.value)}
            />
          </div>

          {/* Charts row */}
          <div className="ad-charts-row">
            {/* Bar chart */}
            <div className="ad-chart-card ad-chart-bar">
              <div className="ad-chart-head">
                <h2 className="ad-chart-title">Monthly Data</h2>
                <div className="ad-chart-legend">
                  <span className="ad-pill ad-pill-bor" />
                  <span className="ad-pill-label">Borrowed</span>
                  <span className="ad-pill ad-pill-ret" />
                  <span className="ad-pill-label">Returned</span>
                </div>
              </div>
              <BarChart data={MONTHLY_DATA} />
            </div>

            {/* Donut chart */}
            <div className="ad-chart-card ad-chart-donut">
              <h2 className="ad-chart-title">Books by Category</h2>
              <DonutChart data={CATEGORIES} />
            </div>
          </div>

          {/* Recent loans table */}
          <div className="ad-table-card">
            <div className="ad-table-head">
              <h2 className="ad-table-title">Recent Book Loans</h2>
              <a href="#" className="ad-view-all" id="ad-view-all-link">
                View All Transactions
              </a>
            </div>

            <table className="ad-table">
              <thead>
                <tr>
                  <th>BOOK TITLE</th>
                  <th>MEMBER NAME</th>
                  <th>LOAN DATE</th>
                  <th>DUE DATE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {LOANS.map((loan, i) => (
                  <tr key={i}>
                    <td className="ad-td-title">{loan.title}</td>
                    <td>{loan.member}</td>
                    <td>{loan.loanDate}</td>
                    <td>{loan.dueDate}</td>
                    <td>
                      <span className={`ad-badge ad-badge-${loan.status.toLowerCase()}`}>
                        {loan.status}
                      </span>
                    </td>
                    <td>
                      <button className="ad-dots-btn">
                        <Icon name="dots" size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>{/* /ad-content */}
      </div>{/* /ad-main */}
    </div>
  );
}

export default AdminDashboard;
