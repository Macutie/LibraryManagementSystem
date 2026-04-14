import { useState } from 'react';
import './MemberManagement.css';

/* ─── Icon helper ────────────────────────────────────── */
function Icon({ name, size = 18 }) {
  const p = {
    grid:      (<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>),
    book:      (<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>),
    exchange:  (<><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></>),
    people:    (<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>),
    bar:       (<><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>),
    settings:  (<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>),
    search:    (<><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>),
    logout:    (<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>),
    library:   (<><rect x="2" y="3" width="6" height="18" rx="1"/><rect x="9" y="8" width="6" height="13" rx="1"/><rect x="16" y="5" width="6" height="16" rx="1"/></>),
    bell:      (<><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>),
    help:      (<><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></>),
    moon:      (<><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></>),
    warning:   (<><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>),
    bolt:      (<><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>),
    filter:    (<><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></>),
    download:  (<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>),
    dots:      (<><circle cx="12" cy="5"  r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.2" fill="currentColor" stroke="none"/></>),
    chevLeft:  (<><polyline points="15 18 9 12 15 6"/></>),
    chevRight: (<><polyline points="9 18 15 12 9 6"/></>),
    personPlus:(<><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></>),
    trendUp:   (<><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
}

/* ─── Nav ────────────────────────────────────────────── */
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard',    icon: 'grid',      section: 'OVERVIEW' },
  { id: 'catalog',   label: 'Book Catalog', icon: 'book',      section: 'OVERVIEW' },
  { id: 'loans',     label: 'Loans',        icon: 'exchange',  section: 'OVERVIEW' },
  { id: 'members',   label: 'Members',      icon: 'people',    section: 'OVERVIEW' },
  { id: 'reports',   label: 'Reports',      icon: 'bar',       section: 'OVERVIEW' },
  { id: 'prefs',     label: 'Preferences',  icon: 'settings',  section: 'SETTINGS' },
];

/* ─── Member data ────────────────────────────────────── */
const MEMBERS = [
  {
    id: 1,
    name:      'Elena Richardson',
    role:      'Premium Scholar',
    idNumber:  'LIB-2024-ERI',
    idColor:   'purple',
    joinDate:  'Oct 12, 2023',
    email:     'elena.r@example.com',
    status:    'active',
    initials:  'ER',
    avatarBg:  '#818cf8',
  },
  {
    id: 2,
    name:      'Marcus Thorne',
    role:      'Research Fellow',
    idNumber:  'LIB-2040-MT',
    idColor:   'orange',
    joinDate:  'Sep 05, 2023',
    email:     'm.thorne@example.com',
    status:    'inactive',
    initials:  'MT',
    avatarBg:  '#34d399',
  },
  {
    id: 3,
    name:      'Sarah Jenkins',
    role:      'Student Member',
    idNumber:  'LIB-2011-SLJ',
    idColor:   'purple',
    joinDate:  'Nov 22, 2023',
    email:     's.jenkins@example.com',
    status:    'active',
    initials:  'SJ',
    avatarBg:  '#f472b6',
  },
  {
    id: 4,
    name:      'James Okonkwo',
    role:      'Premium Scholar',
    idNumber:  'LIB-2022-JO',
    idColor:   'blue',
    joinDate:  'Mar 15, 2023',
    email:     'j.okonkwo@example.com',
    status:    'active',
    initials:  'JO',
    avatarBg:  '#fb923c',
  },
  {
    id: 5,
    name:      'Chloe Reyes',
    role:      'Student Member',
    idNumber:  'LIB-2023-CR',
    idColor:   'purple',
    joinDate:  'Jan 08, 2024',
    email:     'c.reyes@example.com',
    status:    'inactive',
    initials:  'CR',
    avatarBg:  '#60a5fa',
  },
];

const TOTAL_PAGES = 125;

/* ─── Main component ─────────────────────────────────── */
function MemberManagement({ onLogout, onNavigate }) {
  const [search,      setSearch]      = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const nav = (id) => { if (onNavigate) onNavigate(id); };

  const filtered = MEMBERS.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())  ||
    m.email.toLowerCase().includes(search.toLowerCase()) ||
    m.idNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mm-layout">

      {/* ══ Sidebar ══ */}
      <aside className="mm-sidebar">
        <div className="mm-brand">
          <span className="mm-brand-icon"><Icon name="library" size={19} /></span>
          <span className="mm-brand-text">Library Admin</span>
        </div>

        <nav className="mm-nav">
          {['OVERVIEW', 'SETTINGS'].map((section) => (
            <div key={section}>
              <p className="mm-nav-section">{section}</p>
              {NAV_ITEMS.filter((n) => n.section === section).map((item) => (
                <button
                  key={item.id}
                  id={`mm-nav-${item.id}`}
                  className={`mm-nav-item${item.id === 'members' ? ' active' : ''}`}
                  onClick={() => nav(item.id)}
                >
                  <Icon name={item.icon} size={16} />
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="mm-sidebar-user">
          <div className="mm-avatar-sm">M</div>
          <div className="mm-user-info">
            <span className="mm-user-name">Mac the Librarian</span>
            <span className="mm-user-role">Administrator</span>
          </div>
          <button className="mm-logout" title="Logout" onClick={onLogout} id="mm-logout-btn">
            <Icon name="logout" size={16} />
          </button>
        </div>
      </aside>

      {/* ══ Main ══ */}
      <div className="mm-main">

        {/* Topbar */}
        <div className="mm-topbar">
          <div className="mm-topbar-search">
            <Icon name="search" size={14} />
            <input
              id="mm-search"
              type="text"
              placeholder="Search books, members, or loan IDs..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            />
          </div>
          <div className="mm-topbar-icons">
            <button className="mm-icon-btn" id="mm-bell-btn"  title="Notifications"><Icon name="bell"  size={17} /></button>
            <button className="mm-icon-btn" id="mm-help-btn"  title="Help">        <Icon name="help"  size={17} /></button>
            <button className="mm-icon-btn" id="mm-dark-btn"  title="Dark mode">   <Icon name="moon"  size={17} /></button>
          </div>
        </div>

        {/* Content */}
        <div className="mm-content">

          {/* Header */}
          <div className="mm-page-header">
            <h1 className="mm-page-title">Member Management</h1>
            <p className="mm-page-sub">Manage and monitor your library scholars.</p>
          </div>

          {/* Stat cards */}
          <div className="mm-stats-row">

            {/* Total Members */}
            <div className="mm-stat-card">
              <div className="mm-stat-top">
                <div className="mm-stat-icon mm-icon-purple">
                  <Icon name="people" size={22} />
                </div>
                <span className="mm-badge mm-badge-green">
                  <Icon name="trendUp" size={11} />
                  +12% growth
                </span>
              </div>
              <p className="mm-stat-label">TOTAL MEMBERS</p>
              <p className="mm-stat-value">1,248</p>
              <div className="mm-stat-bar">
                <div className="mm-stat-bar-fill" style={{ width: '72%' }} />
              </div>
            </div>

            {/* Active Today */}
            <div className="mm-stat-card">
              <div className="mm-stat-top">
                <div className="mm-stat-icon mm-icon-indigo">
                  <Icon name="bolt" size={22} />
                </div>
                <span className="mm-badge mm-badge-blue">
                  <span className="mm-live-dot" />
                  Live Now
                </span>
              </div>
              <p className="mm-stat-label">ACTIVE TODAY</p>
              <p className="mm-stat-value">
                86 <span className="mm-stat-unit">scholars</span>
              </p>
              <p className="mm-stat-hint">Peak activity detected at 11:00 AM</p>
            </div>

            {/* Overdue Accounts */}
            <div className="mm-stat-card">
              <div className="mm-stat-top">
                <div className="mm-stat-icon mm-icon-red">
                  <Icon name="warning" size={22} />
                </div>
                <span className="mm-action-needed">Action Needed</span>
              </div>
              <p className="mm-stat-label">OVERDUE ACCOUNTS</p>
              <p className="mm-stat-value mm-value-red">05</p>
              <div className="mm-toggles">
                <span className="mm-toggle mm-toggle-off" />
                <span className="mm-toggle mm-toggle-off" />
                <span className="mm-toggle mm-toggle-on" />
              </div>
            </div>

          </div>

          {/* Member Registry */}
          <div className="mm-registry-card">
            <div className="mm-registry-header">
              <h2 className="mm-registry-title">Member Registry</h2>
              <div className="mm-registry-actions">
                <button className="mm-action-btn" id="mm-filter-btn">
                  <Icon name="filter" size={13} />
                  Filter
                </button>
                <span className="mm-action-divider" />
                <button className="mm-action-btn" id="mm-export-btn">
                  <Icon name="download" size={13} />
                  Export
                </button>
              </div>
            </div>

            <table className="mm-table">
              <thead>
                <tr>
                  <th className="mm-th-member">MEMBER</th>
                  <th>ID NUMBER</th>
                  <th>JOIN DATE</th>
                  <th>EMAIL ADDRESS</th>
                  <th>STATUS</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((m) => (
                  <tr key={m.id}>

                    {/* Member name + role + avatar */}
                    <td className="mm-td-member" onClick={() => nav('memberProfile')} style={{ cursor: 'pointer' }}>
                      <div
                        className="mm-avatar"
                        style={{ background: m.avatarBg + '33', color: m.avatarBg }}
                      >
                        {m.initials}
                      </div>
                      <div className="mm-member-info">
                        <span className="mm-member-name">{m.name}</span>
                        <span className="mm-member-role">{m.role}</span>
                      </div>
                    </td>

                    {/* ID Number */}
                    <td>
                      <span className={`mm-id-badge mm-id-${m.idColor}`}>
                        {m.idNumber}
                      </span>
                    </td>

                    {/* Join date */}
                    <td className="mm-td-date">{m.joinDate}</td>

                    {/* Email */}
                    <td className="mm-td-email">{m.email}</td>

                    {/* Status */}
                    <td>
                      <span className={`mm-status-badge mm-status-${m.status}`}>
                        + {m.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td>
                      <button className="mm-dots-btn" id={`mm-dots-${m.id}`}>
                        <Icon name="dots" size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination footer */}
            <div className="mm-table-footer">
              <span className="mm-showing">
                Showing 1-10 of <strong>1,248</strong> library scholars
              </span>
              <div className="mm-pagination">
                <button
                  className="mm-pg-arrow"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  id="mm-pg-prev"
                >
                  <Icon name="chevLeft" size={14} />
                </button>
                {[1, 2, 3].map((p) => (
                  <button
                    key={p}
                    id={`mm-pg-${p}`}
                    className={`mm-pg-num${currentPage === p ? ' active' : ''}`}
                    onClick={() => setCurrentPage(p)}
                  >
                    {p}
                  </button>
                ))}
                <span className="mm-pg-ellipsis">…</span>
                <button
                  id={`mm-pg-${TOTAL_PAGES}`}
                  className={`mm-pg-num${currentPage === TOTAL_PAGES ? ' active' : ''}`}
                  onClick={() => setCurrentPage(TOTAL_PAGES)}
                >
                  {TOTAL_PAGES}
                </button>
                <button
                  className="mm-pg-arrow"
                  disabled={currentPage === TOTAL_PAGES}
                  onClick={() => setCurrentPage((p) => Math.min(TOTAL_PAGES, p + 1))}
                  id="mm-pg-next"
                >
                  <Icon name="chevRight" size={14} />
                </button>
              </div>
            </div>
          </div>

        </div>{/* /mm-content */}
      </div>{/* /mm-main */}

      {/* Floating add-member button */}
      <button className="mm-fab" id="mm-add-member-fab" title="Add new member">
        <Icon name="personPlus" size={21} />
      </button>

    </div>
  );
}

export default MemberManagement;
