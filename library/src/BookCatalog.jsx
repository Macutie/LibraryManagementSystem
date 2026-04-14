import { useState } from 'react';
import './BookCatalog.css';
import AddBookModal from './AddBookModal';

/* ─── Shared Icon helper (same as AdminDashboard) ─────── */
function Icon({ name, size = 18 }) {
  const paths = {
    grid: (<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>),
    book: (<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>),
    exchange: (<><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></>),
    people: (<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>),
    bar: (<><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>),
    settings: (<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>),
    search: (<><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>),
    plus: (<><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>),
    logout: (<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>),
    library: (<><rect x="2" y="3" width="6" height="18" rx="1"/><rect x="9" y="8" width="6" height="13" rx="1"/><rect x="16" y="5" width="6" height="16" rx="1"/></>),
    eye: (<><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>),
    edit: (<><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></>),
    trash: (<><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></>),
    bell: (<><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>),
    filter: (<><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></>),
    chevronDown: (<><polyline points="6 9 12 15 18 9"/></>),
    chevronLeft: (<><polyline points="15 18 9 12 15 6"/></>),
    chevronRight: (<><polyline points="9 18 15 12 9 6"/></>),
    refresh: (<><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></>),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

/* ─── Sidebar nav config ─────────────────────────────── */
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard',   icon: 'grid',     section: 'OVERVIEW' },
  { id: 'catalog',   label: 'Book Catalog', icon: 'book',    section: 'OVERVIEW' },
  { id: 'loans',     label: 'Loans',        icon: 'exchange', section: 'OVERVIEW' },
  { id: 'members',   label: 'Members',      icon: 'people',   section: 'OVERVIEW' },
  { id: 'reports',   label: 'Reports',      icon: 'bar',      section: 'OVERVIEW' },
  { id: 'prefs',     label: 'Preferences',  icon: 'settings', section: 'SETTINGS' },
];

/* ─── Book data ──────────────────────────────────────── */
const ALL_BOOKS = [
  { id: 1, title: 'The Midnight Library',      author: 'Matt Haig',       isbn: '978-0525559474', category: 'Fiction',   status: 'available',   cover: 'linear-gradient(160deg,#0d4f60 0%,#1a8ca0 100%)' },
  { id: 2, title: 'Atomic Habits',             author: 'James Clear',     isbn: '978-0735211292', category: 'Self-Help', status: 'checked-out', cover: 'linear-gradient(160deg,#0e6b5a 0%,#15b88a 100%)' },
  { id: 3, title: 'Project Hail Mary',         author: 'Andy Weir',       isbn: '978-0593135204', category: 'Sci-Fi',    status: 'reserved',    cover: 'linear-gradient(160deg,#151535 0%,#2d2d6e 100%)' },
  { id: 4, title: 'The Psychology of Money',   author: 'Morgan Housel',   isbn: '978-0857197689', category: 'Finance',   status: 'available',   cover: 'linear-gradient(160deg,#1a5c42 0%,#2ea872 100%)' },
  { id: 5, title: 'Sapiens',                   author: 'Yuval Noah Harari',isbn: '978-0062316097',category: 'History',   status: 'available',   cover: 'linear-gradient(160deg,#5c1a1a 0%,#a83030 100%)' },
  { id: 6, title: 'Deep Work',                 author: 'Cal Newport',     isbn: '978-1455586691', category: 'Self-Help', status: 'checked-out', cover: 'linear-gradient(160deg,#2d2d2d 0%,#555 100%)' },
  { id: 7, title: 'Dune',                      author: 'Frank Herbert',   isbn: '978-0441013593', category: 'Sci-Fi',    status: 'available',   cover: 'linear-gradient(160deg,#5c480a 0%,#a88520 100%)' },
  { id: 8, title: 'The Lean Startup',          author: 'Eric Ries',       isbn: '978-0307887894', category: 'Business',  status: 'reserved',    cover: 'linear-gradient(160deg,#0a305c 0%,#1a5ca8 100%)' },
  { id: 9, title: '1984',                      author: 'George Orwell',   isbn: '978-0451524935', category: 'Fiction',   status: 'available',   cover: 'linear-gradient(160deg,#1a0a0a 0%,#4a1a1a 100%)' },
  { id: 10,title: 'Rich Dad Poor Dad',         author: 'Robert Kiyosaki', isbn: '978-1612680194', category: 'Finance',   status: 'checked-out', cover: 'linear-gradient(160deg,#7a4500 0%,#cc7700 100%)' },
];

const STATUS_LABELS = {
  'available':   { label: 'AVAILABLE',   dot: '#22c55e' },
  'checked-out': { label: 'CHECKED OUT', dot: '#f97316' },
  'reserved':    { label: 'RESERVED',    dot: '#3b82f6' },
};

const FILTER_TABS = ['All', 'Available', 'Checked Out', 'Reserved'];

const PAGE_SIZE = 4;
const TOTAL_BOOKS = 1240;
const TOTAL_PAGES = 124;

/* ─── Main component ─────────────────────────────────── */
function BookCatalog({ onLogout, onNavigate }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [currentPage,  setCurrentPage]  = useState(1);
  const [search,       setSearch]        = useState('');
  const [loading,      setLoading]       = useState(false);
  const [showAddModal, setShowAddModal]  = useState(false);

  const handleBookAdded = (bookData) => {
    // In a real app you'd add the book to state/DB here
    console.log('New book added:', bookData);
  };

  /* Filter logic */
  const filtered = ALL_BOOKS.filter((b) => {
    const matchSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.isbn.includes(search);
    const matchFilter =
      activeFilter === 'All' ||
      (activeFilter === 'Available'   && b.status === 'available')   ||
      (activeFilter === 'Checked Out' && b.status === 'checked-out') ||
      (activeFilter === 'Reserved'    && b.status === 'reserved');
    return matchSearch && matchFilter;
  });

  const displayed = filtered.slice(0, PAGE_SIZE);

  const handleLoadMore = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  const nav = (id) => {
    if (onNavigate) onNavigate(id);
  };

  return (
    <div className="bc-layout">

      {/* ══ Sidebar ══ */}
      <aside className="bc-sidebar">
        <div className="bc-brand">
          <span className="bc-brand-icon"><Icon name="library" size={19} /></span>
          <span className="bc-brand-text">Library Admin</span>
        </div>

        <nav className="bc-nav">
          {['OVERVIEW', 'SETTINGS'].map((section) => (
            <div key={section}>
              <p className="bc-nav-section">{section}</p>
              {NAV_ITEMS.filter((n) => n.section === section).map((item) => (
                <button
                  key={item.id}
                  id={`bc-nav-${item.id}`}
                  className={`bc-nav-item${item.id === 'catalog' ? ' active' : ''}`}
                  onClick={() => nav(item.id)}
                >
                  <Icon name={item.icon} size={16} />
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="bc-sidebar-user">
          <div className="bc-avatar">M</div>
          <div className="bc-user-info">
            <span className="bc-user-name">Mac the Librarian</span>
            <span className="bc-user-role">Administrator</span>
          </div>
          <button className="bc-logout" title="Logout" onClick={onLogout} id="bc-logout-btn">
            <Icon name="logout" size={16} />
          </button>
        </div>
      </aside>

      {/* ══ Main ══ */}
      <div className="bc-main">

        {/* Top bar */}
        <div className="bc-topbar">
          <div className="bc-topbar-search">
            <Icon name="search" size={14} />
            <input
              id="bc-top-search"
              type="text"
              placeholder="Search books, members, or loan IDs..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            />
          </div>
          <div className="bc-topbar-actions">
            <button className="bc-bell-btn" id="bc-bell-btn" title="Notifications">
              <Icon name="bell" size={17} />
            </button>
            <button className="bc-add-btn" id="bc-add-btn" onClick={() => setShowAddModal(true)}>
              <Icon name="plus" size={14} />
              Add New Book
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bc-content">

          {/* Page header + filters */}
          <div className="bc-page-header">
            <div>
              <h1 className="bc-page-title">Book Catalog</h1>
              <p className="bc-page-sub">Manage 12,482 titles in your collection</p>
            </div>
            <div className="bc-filter-row">
              <div className="bc-filter-tabs">
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    id={`bc-filter-${tab.toLowerCase().replace(' ', '-')}`}
                    className={`bc-tab${activeFilter === tab ? ' active' : ''}`}
                    onClick={() => { setActiveFilter(tab); setCurrentPage(1); }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <button className="bc-filter-by" id="bc-filter-by-btn">
                <Icon name="filter" size={14} />
                Filter By
                <Icon name="chevronDown" size={14} />
              </button>
            </div>
          </div>

          {/* Table card */}
          <div className="bc-table-card">
            <table className="bc-table">
              <thead>
                <tr>
                  <th className="bc-th-details">BOOK DETAILS</th>
                  <th>ISBN</th>
                  <th>CATEGORY</th>
                  <th>STATUS</th>
                  <th className="bc-th-actions">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {displayed.map((book) => {
                  const st = STATUS_LABELS[book.status];
                  return (
                    <tr key={book.id}>
                      {/* Book details cell */}
                      <td className="bc-td-details">
                        <div
                          className="bc-cover"
                          style={{ background: book.cover }}
                          aria-label={book.title}
                        >
                          <span className="bc-cover-letter">{book.title[0]}</span>
                        </div>
                        <div className="bc-book-info">
                          <span className="bc-book-title">{book.title}</span>
                          <span className="bc-book-author">{book.author}</span>
                        </div>
                      </td>
                      <td className="bc-td-isbn">{book.isbn}</td>
                      <td>
                        <span className="bc-category-badge">{book.category}</span>
                      </td>
                      <td>
                        <span className={`bc-status bc-status-${book.status}`}>
                          <span className="bc-status-dot" style={{ background: st.dot }} />
                          {st.label}
                        </span>
                      </td>
                      <td>
                        <div className="bc-actions">
                          <button className="bc-action-btn" title="View" id={`bc-view-${book.id}`}>
                            <Icon name="eye" size={15} />
                          </button>
                          <button className="bc-action-btn" title="Edit" id={`bc-edit-${book.id}`}>
                            <Icon name="edit" size={15} />
                          </button>
                          <button className="bc-action-btn bc-action-del" title="Delete" id={`bc-del-${book.id}`}>
                            <Icon name="trash" size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Pagination row */}
            <div className="bc-pagination-row">
              <span className="bc-showing">
                Showing <strong>1</strong> to <strong>{Math.min(PAGE_SIZE, filtered.length)}</strong> of{' '}
                <strong>{TOTAL_BOOKS.toLocaleString()}</strong> books
              </span>

              <div className="bc-pagination">
                <button
                  className="bc-page-btn bc-page-prev"
                  id="bc-page-prev"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  <Icon name="chevronLeft" size={14} />
                  Previous
                </button>

                {[1, 2, 3].map((p) => (
                  <button
                    key={p}
                    id={`bc-page-${p}`}
                    className={`bc-page-num${currentPage === p ? ' active' : ''}`}
                    onClick={() => setCurrentPage(p)}
                  >
                    {p}
                  </button>
                ))}

                <span className="bc-page-ellipsis">…</span>

                <button
                  id={`bc-page-${TOTAL_PAGES}`}
                  className={`bc-page-num${currentPage === TOTAL_PAGES ? ' active' : ''}`}
                  onClick={() => setCurrentPage(TOTAL_PAGES)}
                >
                  {TOTAL_PAGES}
                </button>

                <button
                  className="bc-page-btn bc-page-next"
                  id="bc-page-next"
                  disabled={currentPage === TOTAL_PAGES}
                  onClick={() => setCurrentPage((p) => Math.min(TOTAL_PAGES, p + 1))}
                >
                  Next
                  <Icon name="chevronRight" size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Load More */}
          <div className="bc-load-more-wrap">
            <button
              className={`bc-load-more-btn${loading ? ' loading' : ''}`}
              id="bc-load-more-btn"
              onClick={handleLoadMore}
              disabled={loading}
            >
              <Icon name="refresh" size={16} />
              {loading ? 'Loading…' : 'Load More Books'}
            </button>
            <p className="bc-preload-label">Preloading next 25 results…</p>
          </div>

        </div>{/* /bc-content */}
      </div>{/* /bc-main */}

      {/* Add Book Modal */}
      {showAddModal && (
        <AddBookModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleBookAdded}
        />
      )}

    </div>
  );
}

export default BookCatalog;
