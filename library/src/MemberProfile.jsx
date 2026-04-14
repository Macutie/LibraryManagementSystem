import { useState } from 'react';
import './MemberProfile.css';

/* ─── Icon Helper ──────────────────────────────────────── */
function Icon({ name, size = 18 }) {
  const p = {
    // standard sidebar
    grid:       (<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>),
    book:       (<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>),
    exchange:   (<><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></>),
    people:     (<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>),
    bar:        (<><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>),
    settings:   (<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>),
    search:     (<><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>),
    logout:     (<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>),
    library:    (<><rect x="2" y="3" width="6" height="18" rx="1"/><rect x="9" y="8" width="6" height="13" rx="1"/><rect x="16" y="5" width="6" height="16" rx="1"/></>),
    bell:       (<><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>),
    help:       (<><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></>),
    moon:       (<><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></>),
    // specific icons for member profile
    pencil:     (<><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></>),
    calendar:   (<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>),
    mail:       (<><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>),
    phone:      (<><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></>),
    userCircle: (<><circle cx="12" cy="12" r="10"/><path d="M12 16c-3 0-5 2-5 2v1a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1s-2-2-5-2z"/><circle cx="12" cy="10" r="3"/></>),
    clock:      (<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" 
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard',    icon: 'grid',     section: 'OVERVIEW' },
  { id: 'catalog',   label: 'Book Catalog', icon: 'book',     section: 'OVERVIEW' },
  { id: 'loans',     label: 'Loans',        icon: 'exchange', section: 'OVERVIEW' },
  { id: 'members',   label: 'Members',      icon: 'people',   section: 'OVERVIEW' },
  { id: 'reports',   label: 'Reports',      icon: 'bar',      section: 'OVERVIEW' },
  { id: 'prefs',     label: 'Preferences',  icon: 'settings', section: 'SETTINGS' },
];

/* ─── Mock Data ─── */
const RECENT_ACTIVITY = [
  { id: 1, title: 'The Midnight Library', author: 'Matt Haig',     status: 'CHECKED OUT', date: 'Jan 31, 2026', cover: '#aebf90' },
  { id: 2, title: 'Atomic Habits',        author: 'James Clear',   status: 'RETURNED',    date: 'Dec 30, 2025', cover: '#a4c0ba' },
  { id: 3, title: 'Great Expectations',   author: 'Charles Dickens',status:'RETURNED',    date: 'Dec 31, 2025', cover: '#adc5cc' },
];

/* ─── Character Avatar Vector ─── */
function AvatarIllustration() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      {/* Torso/Shirt */}
      <path d="M15 100 c0-25 15-40 35-40 s35 15 35 40 Z" fill="#69aeb0" />
      {/* Neck */}
      <path d="M42 62 h16 v10 q-8 5 -16 0 Z" fill="#eaba9f" />
      {/* Shirt collar */}
      <path d="M42 62 l8 14 l8 -14 l6 4 l-14 20 l-14 -20 Z" fill="#589799" />
      {/* Head */}
      <circle cx="50" cy="40" r="18" fill="#fcd2b5" />
      {/* Eyes */}
      <circle cx="43" cy="38" r="1.5" fill="#2d3748" />
      <circle cx="57" cy="38" r="1.5" fill="#2d3748" />
      {/* Nose */}
      <path d="M49 39 v5 h2" fill="none" stroke="#d59c7a" strokeWidth="1.5" strokeLinecap="round" />
      {/* Mouth */}
      <path d="M46 50 q4 3 8 0" fill="none" stroke="#c48a6a" strokeWidth="1.5" strokeLinecap="round"/>
      {/* Hair */}
      <path d="M32 45 c0-30 36-30 36 0 c0 -15 -36 -15 -36 0" fill="#29303b"/>
      <path d="M 33 45 Q 30 20 50 18 Q 70 20 67 45 Q 60 25 50 25 Q 40 25 33 45 Z" fill="#29303b" />
    </svg>
  );
}

/* ─── Main Component ─────────────────────────────────── */
function MemberProfile({ onLogout, onNavigate }) {
  const [search, setSearch] = useState('');

  const nav = (id) => { if (onNavigate) onNavigate(id); };

  return (
    <div className="mp-layout">
      {/* ══ Sidebar ══ */}
      <aside className="mp-sidebar">
        <div className="mp-brand">
          <span className="mp-brand-icon"><Icon name="library" size={19} /></span>
          <span className="mp-brand-text">Library Admin</span>
        </div>

        <nav className="mp-nav">
          {['OVERVIEW', 'SETTINGS'].map((section) => (
            <div key={section}>
              <p className="mp-nav-section">{section}</p>
              {NAV_ITEMS.filter((n) => n.section === section).map((item) => (
                <button
                  key={item.id}
                  id={`mp-nav-${item.id}`}
                  className={`mp-nav-item${item.id === 'members' ? ' active' : ''}`}
                  onClick={() => nav(item.id)}
                >
                  <Icon name={item.icon} size={16} />
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="mp-sidebar-user">
          <div className="mp-avatar-sm">M</div>
          <div className="mp-user-info">
            <span className="mp-user-name">Mac the Librarian</span>
            <span className="mp-user-role">Administrator</span>
          </div>
          <button className="mp-logout" title="Logout" onClick={onLogout} id="mp-logout-btn">
            <Icon name="logout" size={16} />
          </button>
        </div>
      </aside>

      {/* ══ Main View ══ */}
      <div className="mp-main">

        {/* Top bar */}
        <div className="mp-topbar">
          <div className="mp-topbar-search">
            <Icon name="search" size={14} />
            <input
              type="text"
              placeholder="Search books, members, or loan IDs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="mp-topbar-actions">
            <button className="mp-icon-btn"><Icon name="bell" size={17} /></button>
            <button className="mp-icon-btn"><Icon name="help" size={17} /></button>
            <button className="mp-icon-btn"><Icon name="moon" size={17} /></button>
            <div className="mp-admin-portal-pill">
              Admin Portal
              <Icon name="userCircle" size={15} />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="mp-content">

          {/* Header Row */}
          <div className="mp-header-block">
            <p className="mp-breadcrumb">
              MEMBERS <span className="mp-slash">/</span> <span className="mp-current">ALEXIES NILO</span>
            </p>
            <div className="mp-header-flex">
              <h1 className="mp-page-title">Member Profile</h1>
              <div className="mp-header-bts">
                <button className="mp-btn-grey">Edit Member</button>
                <button className="mp-btn-purple">Issue New Loan</button>
              </div>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="mp-profile-grid">

            {/* LEFT COLUMN */}
            <div className="mp-col-left">

              {/* Profile Card */}
              <div className="mp-card mp-profile-card">
                <div className="mp-avatar-wrap">
                  <div className="mp-avatar-inner">
                    <AvatarIllustration />
                  </div>
                  <div className="mp-active-dot" />
                </div>

                <h2 className="mp-name">Alexies Nilo</h2>
                <p className="mp-id">LIB-1024-ER</p>
                <div className="mp-badge-active">ACTIVE MEMBER</div>

                <div className="mp-meta-list">
                  <div className="mp-meta-item">
                    <div className="mp-meta-icon"><Icon name="calendar" size={18} /></div>
                    <div className="mp-meta-text">
                      <p className="mp-meta-lbl">JOIN DATE</p>
                      <p className="mp-meta-val">Oct 12, 2023</p>
                    </div>
                  </div>
                  <div className="mp-meta-item">
                    <div className="mp-meta-icon"><Icon name="mail" size={18} /></div>
                    <div className="mp-meta-text">
                      <p className="mp-meta-lbl">EMAIL ADDRESS</p>
                      <p className="mp-meta-val">alexiesnilo@gmail.com</p>
                    </div>
                  </div>
                  <div className="mp-meta-item">
                    <div className="mp-meta-icon"><Icon name="phone" size={18} /></div>
                    <div className="mp-meta-text">
                      <p className="mp-meta-lbl">PHONE</p>
                      <p className="mp-meta-val">09163566767</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes Card */}
              <div className="mp-notes-card">
                <div className="mp-notes-hdr">
                  <h3>Archivist Notes</h3>
                  <button className="mp-edit-notes"><Icon name="pencil" size={13} /></button>
                </div>
                <p className="mp-notes-txt">
                  "Preferential access to the Rare Manuscript wing. Interested in 19th-century transatlantic literature."
                </p>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="mp-col-right">

              {/* Stats Row */}
              <div className="mp-stats-row">
                <div className="mp-stat-card border-indigo">
                  <p className="mp-stat-lbl">TOTAL BORROWED</p>
                  <p className="mp-stat-val">12 <span>Volumes</span></p>
                </div>
                <div className="mp-stat-card border-dark">
                  <p className="mp-stat-lbl">CURRENTLY READING</p>
                  <p className="mp-stat-val">2 <span>On Loan</span></p>
                </div>
                <div className="mp-stat-card border-red">
                  <p className="mp-stat-lbl">OVERDUE ITEMS</p>
                  <p className="mp-stat-val text-red">0 <span className="text-red">Alerts</span></p>
                </div>
              </div>

              {/* Personal Information */}
              <div className="mp-card">
                <div className="mp-card-hdr">
                  <span className="mp-hdr-icon"><Icon name="userCircle" size={18} /></span>
                  <h3>Personal Information</h3>
                </div>
                <div className="mp-info-grid">
                  <div className="mp-info-col">
                    <p className="mp-info-lbl">FULL NAME</p>
                    <p className="mp-info-val">Elena Margaret Richardson</p>
                  </div>
                  <div className="mp-info-col">
                    <p className="mp-info-lbl">MEMBERSHIP TYPE</p>
                    <p className="mp-info-val flex-val">
                      Premium Scholar <span className="mp-dot-purple" />
                    </p>
                  </div>
                  <div className="mp-info-col full">
                    <p className="mp-info-lbl">RESIDENTIAL ADDRESS</p>
                    <p className="mp-info-val">4221 Westover Circle, Shaker Heights, OH 44122</p>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="mp-card mp-flex-card">
                <div className="mp-card-hdr stretch">
                  <div className="mp-hdr-left">
                    <span className="mp-hdr-icon"><Icon name="clock" size={18} /></span>
                    <h3>Recent Activity</h3>
                  </div>
                  <button className="mp-view-all">View All History</button>
                </div>

                <div className="mp-activity-list">
                  {RECENT_ACTIVITY.map((activity) => (
                    <div className="mp-activity-item" key={activity.id}>
                      {/* Book Cover Pseudo-Icon */}
                      <div className="mp-book-cover" style={{ backgroundColor: activity.cover }}>
                        <div className="mp-book-spine" />
                        <div className="mp-book-lines">
                          <span /><span /><span />
                        </div>
                      </div>

                      {/* Details */}
                      <div className="mp-activity-details">
                        <h4>{activity.title}</h4>
                        <p>by {activity.author}</p>
                      </div>

                      {/* Status */}
                      <div className="mp-activity-status">
                        <span className={`mp-status-badge ${activity.status === 'CHECKED OUT' ? 'checked-out' : 'returned'}`}>
                          {activity.status}
                        </span>
                        <span className="mp-activity-date">{activity.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>{/* /RIGHT COLUMN */}
          </div>{/* /mp-profile-grid */}

        </div>{/* /mp-content */}
      </div>{/* /mp-main */}
    </div>
  );
}

export default MemberProfile;
