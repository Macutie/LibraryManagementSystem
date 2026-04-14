import { useState } from 'react';
import './LoanManagement.css';
import IssueLoanModal from './IssueLoanModal';

/* ─── Icon helper ────────────────────────────────────── */
function Icon({ name, size = 18 }) {
  const p = {
    grid: (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>),
    book: (<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></>),
    exchange: (<><polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></>),
    people: (<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>),
    bar: (<><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>),
    settings: (<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>),
    search: (<><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>),
    logout: (<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>),
    library: (<><rect x="2" y="3" width="6" height="18" rx="1" /><rect x="9" y="8" width="6" height="13" rx="1" /><rect x="16" y="5" width="6" height="16" rx="1" /></>),
    plus: (<><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>),
    bell: (<><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></>),
    help: (<><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></>),
    moon: (<><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></>),
    trendUp: (<><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></>),
    alarm: (<><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2 2" /><path d="M5 3L2 6" /><path d="M22 6l-3-3" /><line x1="12" y1="1" x2="12" y2="3" /></>),
    refresh: (<><polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" /></>),
    warning: (<><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>),
    filter: (<><line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" /></>),
    download: (<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></>),
    dots: (<><circle cx="12" cy="5" r="1.2" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" /><circle cx="12" cy="19" r="1.2" fill="currentColor" stroke="none" /></>),
    chevLeft: (<><polyline points="15 18 9 12 15 6" /></>),
    chevRight: (<><polyline points="9 18 15 12 9 6" /></>),
    qr: (<><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="5" y="5" width="3" height="3" /><rect x="16" y="5" width="3" height="3" /><rect x="5" y="16" width="3" height="3" /><line x1="14" y1="14" x2="14" y2="14.01" /><line x1="18" y1="14" x2="18" y2="14.01" /><line x1="21" y1="14" x2="21" y2="14.01" /><line x1="14" y1="18" x2="14" y2="18.01" /><line x1="18" y1="18" x2="21" y2="18" /><line x1="21" y1="21" x2="21" y2="18" /><line x1="14" y1="21" x2="18" y2="21" /></>),
    calendar: (<><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>),
    fileText: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></>),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
}

/* ─── Nav config ─────────────────────────────────────── */
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid', section: 'OVERVIEW' },
  { id: 'catalog', label: 'Book Catalog', icon: 'book', section: 'OVERVIEW' },
  { id: 'loans', label: 'Loans', icon: 'exchange', section: 'OVERVIEW' },
  { id: 'members', label: 'Members', icon: 'people', section: 'OVERVIEW' },
  { id: 'reports', label: 'Reports', icon: 'bar', section: 'OVERVIEW' },
  { id: 'prefs', label: 'Preferences', icon: 'settings', section: 'SETTINGS' },
];

/* ─── Loan data ──────────────────────────────────────── */
const LOANS = [
  {
    id: 1,
    book: { title: 'The Midnight Library', author: 'Matt Haig', isbn: '9780525559474', cover: 'linear-gradient(155deg,#2a2a3e 0%,#44446e 100%)' },
    member: { name: 'Elena Richardson', initials: 'ER', color: '#818cf8' },
    loanDate: 'Dec 30, 2025',
    dueDate: 'Jan 30, 2026',
    status: 'overdue',
    dueDateRed: true,
    dueStrike: false,
  },
  {
    id: 2,
    book: { title: 'Meditations', author: 'Marcus Aurelius', isbn: '9780812968255', cover: 'linear-gradient(155deg,#c8b89a 0%,#a89478 100%)' },
    member: { name: 'Marcus Thorne', initials: 'MT', color: '#34d399' },
    loanDate: 'Jan 30, 2026',
    dueDate: 'Feb 28, 2026',
    status: 'active',
    dueDateRed: false,
    dueStrike: false,
  },
  {
    id: 3,
    book: { title: 'Sapiens: A Brief History', author: 'Yuval Noah Harari', isbn: '9780062316110', cover: 'linear-gradient(155deg,#c9a84c 0%,#a88030 100%)' },
    member: { name: 'Sarah Jenkins', initials: 'SJ', color: '#f472b6' },
    loanDate: 'Jan 30, 2026',
    dueDate: 'Feb 28, 2026',
    status: 'returned',
    dueDateRed: false,
    dueStrike: true,
  },
  {
    id: 4,
    book: { title: 'Atomic Habits', author: 'James Clear', isbn: '9780735211292', cover: 'linear-gradient(155deg,#0e6b5a 0%,#15b88a 100%)' },
    member: { name: 'James Okonkwo', initials: 'JO', color: '#fb923c' },
    loanDate: 'Feb 1, 2026',
    dueDate: 'Feb 8, 2026',
    status: 'overdue',
    dueDateRed: true,
    dueStrike: false,
  },
  {
    id: 5,
    book: { title: 'Project Hail Mary', author: 'Andy Weir', isbn: '9780593135204', cover: 'linear-gradient(155deg,#151535 0%,#2d2d6e 100%)' },
    member: { name: 'Chloe Reyes', initials: 'CR', color: '#60a5fa' },
    loanDate: 'Feb 2, 2026',
    dueDate: 'Feb 16, 2026',
    status: 'active',
    dueDateRed: false,
    dueStrike: false,
  },
];

const STATUS_CFG = {
  overdue: { label: 'OVERDUE', cls: 'lm-badge-overdue' },
  active: { label: 'ACTIVE', cls: 'lm-badge-active' },
  returned: { label: 'RETURNED', cls: 'lm-badge-returned' },
};

const TOTAL_PAGES = 125;

/* ─── Main component ─────────────────────────────────── */
function LoanManagement({ onLogout, onNavigate }) {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [darkMode, setDarkMode] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);

  const handleLoanIssued = (loanData) => {
    console.log('Loan issued:', loanData);
  };

  const nav = (id) => { if (onNavigate) onNavigate(id); };

  const filtered = LOANS.filter((l) =>
    l.book.title.toLowerCase().includes(search.toLowerCase()) ||
    l.member.name.toLowerCase().includes(search.toLowerCase()) ||
    l.book.isbn.includes(search)
  );

  return (
    <div className={`lm-layout${darkMode ? ' dark' : ''}`}>

      {/* ══ Sidebar ══ */}
      <aside className="lm-sidebar">
        <div className="lm-brand">
          <span className="lm-brand-icon"><Icon name="library" size={19} /></span>
          <span className="lm-brand-text">Library Admin</span>
        </div>

        <nav className="lm-nav">
          {['OVERVIEW', 'SETTINGS'].map((section) => (
            <div key={section}>
              <p className="lm-nav-section">{section}</p>
              {NAV_ITEMS.filter((n) => n.section === section).map((item) => (
                <button
                  key={item.id}
                  id={`lm-nav-${item.id}`}
                  className={`lm-nav-item${item.id === 'loans' ? ' active' : ''}`}
                  onClick={() => nav(item.id)}
                >
                  <Icon name={item.icon} size={16} />
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="lm-sidebar-user">
          <div className="lm-avatar">M</div>
          <div className="lm-user-info">
            <span className="lm-user-name">Mac the Librarian</span>
            <span className="lm-user-role">Administrator</span>
          </div>
          <button className="lm-logout" title="Logout" onClick={onLogout} id="lm-logout-btn">
            <Icon name="logout" size={16} />
          </button>
        </div>
      </aside>

      {/* ══ Main ══ */}
      <div className="lm-main">

        {/* Top bar */}
        <div className="lm-topbar">
          <div className="lm-topbar-search">
            <Icon name="search" size={14} />
            <input
              id="lm-top-search"
              type="text"
              placeholder="Search books, members, or loan IDs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="lm-topbar-icons">
            <button className="lm-icon-btn" title="Notifications" id="lm-bell-btn">
              <Icon name="bell" size={17} />
            </button>
            <button className="lm-icon-btn" title="Help" id="lm-help-btn">
              <Icon name="help" size={17} />
            </button>
            <button
              className="lm-icon-btn"
              title="Toggle dark mode"
              id="lm-dark-btn"
              onClick={() => setDarkMode((d) => !d)}
            >
              <Icon name="moon" size={17} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="lm-content">

          {/* Page header */}
          <div className="lm-page-header">
            <div>
              <h1 className="lm-page-title">Book Loaning Management</h1>
              <p className="lm-page-sub">
                <Icon name="calendar" size={13} />
                Archives active monitoring &nbsp;•&nbsp; Monday, February 2, 2026
              </p>
            </div>
            <button className="lm-btn-new" id="lm-new-loan-btn" onClick={() => setShowIssueModal(true)}>
              <Icon name="plus" size={14} />
              New Loan Entry
            </button>
          </div>

          {/* Stat cards */}
          <div className="lm-stats-row">

            {/* TODAY'S LOANS */}
            <div className="lm-stat-card">
              <div className="lm-stat-icon-wrap lm-stat-purple">
                <Icon name="trendUp" size={22} />
              </div>
              <div className="lm-stat-body">
                <p className="lm-stat-label">TODAY'S LOANS</p>
                <p className="lm-stat-value">42</p>
                <span className="lm-stat-badge lm-stat-badge-green">+12%</span>
              </div>
              <div className="lm-stat-icon-right lm-stat-right-light">
                <Icon name="fileText" size={26} />
              </div>
            </div>

            {/* DUE TODAY */}
            <div className="lm-stat-card">
              <div className="lm-stat-icon-wrap lm-stat-blue">
                <Icon name="alarm" size={22} />
              </div>
              <div className="lm-stat-body">
                <p className="lm-stat-label">DUE TODAY</p>
                <p className="lm-stat-value">
                  1<span className="lm-stat-value-small">8</span>
                </p>
              </div>
              <div className="lm-stat-icon-right lm-stat-right-light">
                <Icon name="calendar" size={26} />
              </div>
            </div>

            {/* OVERDUE TODAY */}
            <div className="lm-stat-card">
              <div className="lm-stat-icon-wrap lm-stat-red">
                <Icon name="refresh" size={22} />
              </div>
              <div className="lm-stat-body">
                <p className="lm-stat-label">OVERDUE TODAY</p>
                <p className="lm-stat-value">
                  0<span className="lm-stat-value-small">7</span>
                </p>
                <span className="lm-stat-action-needed">ACTION NEEDED</span>
              </div>
              <div className="lm-stat-icon-right lm-stat-right-warn">
                <Icon name="warning" size={28} />
              </div>
            </div>

          </div>

          {/* Ledger */}
          <div className="lm-ledger-card">

            {/* Ledger header */}
            <div className="lm-ledger-header">
              <h2 className="lm-ledger-title">Active Loan Ledger</h2>
              <div className="lm-ledger-actions">
                <button className="lm-ledger-btn" id="lm-filter-btn">
                  <Icon name="filter" size={13} />
                  Filter
                </button>
                <span className="lm-ledger-divider" />
                <button className="lm-ledger-btn" id="lm-export-btn">
                  <Icon name="download" size={13} />
                  Export
                </button>
              </div>
            </div>

            {/* Table */}
            <table className="lm-table">
              <thead>
                <tr>
                  <th className="lm-th-book">BOOK TITLE</th>
                  <th>MEMBER NAME</th>
                  <th>LOAN DATE</th>
                  <th>DUE DATE</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((loan) => {
                  const st = STATUS_CFG[loan.status];
                  return (
                    <tr key={loan.id}>

                      {/* Book title + details */}
                      <td className="lm-td-book">
                        <div
                          className="lm-book-cover"
                          style={{ background: loan.book.cover }}
                        >
                          <span className="lm-cover-letter">{loan.book.title[0]}</span>
                        </div>
                        <div className="lm-book-info">
                          <span className="lm-book-title">{loan.book.title}</span>
                          <span className="lm-book-meta">
                            {loan.book.author} • ISBN: {loan.book.isbn}
                          </span>
                        </div>
                      </td>

                      {/* Member */}
                      <td className="lm-td-member">
                        <div
                          className="lm-member-avatar"
                          style={{ background: loan.member.color + '33', color: loan.member.color }}
                        >
                          {loan.member.initials}
                        </div>
                        <span className="lm-member-name">{loan.member.name}</span>
                      </td>

                      {/* Loan date */}
                      <td className="lm-td-date">{loan.loanDate}</td>

                      {/* Due date */}
                      <td className={`lm-td-date${loan.dueDateRed ? ' lm-date-red' : ''}${loan.dueStrike ? ' lm-date-strike' : ''}`}>
                        {loan.dueDate}
                      </td>

                      {/* Status */}
                      <td>
                        <span className={`lm-badge ${st.cls}`}>{st.label}</span>
                      </td>

                      {/* Actions */}
                      <td>
                        <button className="lm-dots-btn" id={`lm-action-${loan.id}`}>
                          <Icon name="dots" size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Pagination footer */}
            <div className="lm-table-footer">
              <span className="lm-showing">
                SHOWING 1-10 OF 1,248 ACTIVE LOANS
              </span>
              <div className="lm-pagination">
                <button
                  className="lm-pg-arrow"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  id="lm-pg-prev"
                >
                  <Icon name="chevLeft" size={14} />
                </button>
                {[1, 2, 3].map((p) => (
                  <button
                    key={p}
                    id={`lm-pg-${p}`}
                    className={`lm-pg-num${currentPage === p ? ' active' : ''}`}
                    onClick={() => setCurrentPage(p)}
                  >
                    {p}
                  </button>
                ))}
                <span className="lm-pg-ellipsis">…</span>
                <button
                  className="lm-pg-arrow"
                  disabled={currentPage === TOTAL_PAGES}
                  onClick={() => setCurrentPage((p) => Math.min(TOTAL_PAGES, p + 1))}
                  id="lm-pg-next"
                >
                  <Icon name="chevRight" size={14} />
                </button>
              </div>
            </div>
          </div>

        </div>{/* /lm-content */}
      </div>{/* /lm-main */}

      {/* Floating QR button */}
      <button className="lm-fab" id="lm-qr-fab" title="Scan barcode">
        <Icon name="qr" size={22} />
      </button>

      {/* Issue Loan Modal */}
      {showIssueModal && (
        <IssueLoanModal
          onClose={() => setShowIssueModal(false)}
          onIssue={handleLoanIssued}
        />
      )}
    </div>
  );
}

export default LoanManagement;
