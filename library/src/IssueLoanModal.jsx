import { useState } from 'react';
import './IssueLoanModal.css';

/* ─── Icons ──────────────────────────────────────────── */
function Icon({ name, size = 18 }) {
  const p = {
    close:   (<><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>),
    search:  (<><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>),
    person:  (<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>),
    edit:    (<><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></>),
    calendar:(<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>),
    check:   (<><polyline points="20 6 9 17 4 12"/></>),
    info:    (<><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>),
    /* Open book icon */
    openBook:(<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></>),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
}

/* ─── Sample data for dropdowns ─────────────────────── */
const BOOK_SUGGESTIONS = [
  'The Midnight Library — Matt Haig',
  'Atomic Habits — James Clear',
  'Project Hail Mary — Andy Weir',
  'The Psychology of Money — Morgan Housel',
  'Sapiens — Yuval Noah Harari',
  'Deep Work — Cal Newport',
  'Dune — Frank Herbert',
  '1984 — George Orwell',
];

const MEMBERS = [
  'Elena Richardson',
  'Marcus Thorne',
  'Sarah Jenkins',
  'James Okonkwo',
  'Chloe Reyes',
  'Ana Dela Cruz',
  'Miguel Santos',
];

/* ── helpers ── */
function todayStr() {
  return new Date().toISOString().split('T')[0];
}
function twoWeeksStr() {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString().split('T')[0];
}

/* ─── Main modal ─────────────────────────────────────── */
function IssueLoanModal({ onClose, onIssue }) {
  const [form, setForm]           = useState({
    bookTitle:  '',
    memberName: '',
    loanDate:   todayStr(),
    dueDate:    twoWeeksStr(),
    condition:  '',
  });
  const [bookQuery,    setBookQuery]    = useState('');
  const [showBookDrop, setShowBookDrop] = useState(false);
  const [submitted,    setSubmitted]    = useState(false);

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const filteredBooks = BOOK_SUGGESTIONS.filter((b) =>
    b.toLowerCase().includes(bookQuery.toLowerCase())
  );

  const selectBook = (book) => {
    setForm((prev) => ({ ...prev, bookTitle: book }));
    setBookQuery(book);
    setShowBookDrop(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (!form.bookTitle || !form.memberName) return;
    if (onIssue) onIssue(form);
    onClose();
  };

  const handleOverlay = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="ilm-overlay" onClick={handleOverlay}>
      <div className="ilm-modal" role="dialog" aria-modal="true" aria-labelledby="ilm-title">

        {/* ── Left panel ── */}
        <aside className="ilm-left-panel">
          <div className="ilm-panel-content">
            <div className="ilm-panel-icon">
              <Icon name="openBook" size={38} />
            </div>
            <h2 className="ilm-panel-heading">Secure<br />Archiving</h2>
          </div>
          <p className="ilm-panel-footer">
            PROPERTY OF THE<br />LIBRARY MANAGEMENT<br />SYSTEM
          </p>
        </aside>

        {/* ── Right panel ── */}
        <div className="ilm-right-panel">

          {/* Header */}
          <div className="ilm-header">
            <div>
              <h2 className="ilm-title" id="ilm-title">Issue a Book</h2>
              <p className="ilm-subtitle">Fill in the details below to record a new loan.</p>
            </div>
            <button className="ilm-close-btn" onClick={onClose} id="ilm-close-btn" aria-label="Close">
              <Icon name="close" size={15} />
            </button>
          </div>

          {/* Form */}
          <form className="ilm-form" onSubmit={handleSubmit} noValidate>

            {/* Book Title */}
            <div className={`ilm-field${submitted && !form.bookTitle ? ' ilm-err' : ''}`}>
              <label className="ilm-label" htmlFor="ilm-book-title">
                BOOK TITLE
                <span className="ilm-label-icon"><Icon name="info" size={12} /></span>
              </label>
              <div className="ilm-input-wrap" style={{ position: 'relative' }}>
                <span className="ilm-input-icon"><Icon name="search" size={14} /></span>
                <input
                  id="ilm-book-title"
                  type="text"
                  className="ilm-input ilm-input-icon-pad"
                  placeholder="Search by title or ISBN..."
                  value={bookQuery}
                  autoComplete="off"
                  onChange={(e) => {
                    setBookQuery(e.target.value);
                    setForm((p) => ({ ...p, bookTitle: e.target.value }));
                    setShowBookDrop(true);
                  }}
                  onFocus={() => setShowBookDrop(true)}
                  onBlur={() => setTimeout(() => setShowBookDrop(false), 150)}
                />
                {showBookDrop && filteredBooks.length > 0 && (
                  <ul className="ilm-dropdown" id="ilm-book-dropdown">
                    {filteredBooks.map((b) => (
                      <li
                        key={b}
                        className="ilm-dropdown-item"
                        onMouseDown={() => selectBook(b)}
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {submitted && !form.bookTitle && (
                <span className="ilm-err-msg">Please select a book</span>
              )}
            </div>

            {/* Member Name */}
            <div className={`ilm-field${submitted && !form.memberName ? ' ilm-err' : ''}`}>
              <label className="ilm-label" htmlFor="ilm-member">MEMBER NAME</label>
              <div className="ilm-input-wrap">
                <span className="ilm-input-icon"><Icon name="person" size={14} /></span>
                <select
                  id="ilm-member"
                  className="ilm-select ilm-input-icon-pad"
                  value={form.memberName}
                  onChange={set('memberName')}
                >
                  <option value="" disabled>Select registered member...</option>
                  {MEMBERS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              {submitted && !form.memberName && (
                <span className="ilm-err-msg">Please select a member</span>
              )}
            </div>

            {/* Loan Date + Due Date */}
            <div className="ilm-date-row">
              <div className="ilm-field">
                <label className="ilm-label" htmlFor="ilm-loan-date">LOAN DATE</label>
                <div className="ilm-input-wrap">
                  <span className="ilm-input-icon"><Icon name="calendar" size={14} /></span>
                  <input
                    id="ilm-loan-date"
                    type="date"
                    className="ilm-input ilm-input-icon-pad"
                    value={form.loanDate}
                    onChange={set('loanDate')}
                  />
                </div>
              </div>
              <div className="ilm-field">
                <label className="ilm-label" htmlFor="ilm-due-date">DUE DATE</label>
                <div className="ilm-input-wrap">
                  <span className="ilm-input-icon"><Icon name="calendar" size={14} /></span>
                  <input
                    id="ilm-due-date"
                    type="date"
                    className="ilm-input ilm-input-icon-pad"
                    value={form.dueDate}
                    onChange={set('dueDate')}
                  />
                </div>
              </div>
            </div>

            {/* Condition on Issue */}
            <div className="ilm-field">
              <label className="ilm-label" htmlFor="ilm-condition">CONDITION ON ISSUE</label>
              <div className="ilm-textarea-wrap">
                <span className="ilm-textarea-icon"><Icon name="edit" size={14} /></span>
                <textarea
                  id="ilm-condition"
                  className="ilm-textarea"
                  placeholder="Note any existing damage or special handling..."
                  rows={3}
                  value={form.condition}
                  onChange={set('condition')}
                />
              </div>
            </div>

            {/* Footer */}
            <div className="ilm-footer">
              <button type="button" className="ilm-btn-cancel" onClick={onClose} id="ilm-cancel-btn">
                Cancel
              </button>
              <button type="submit" className="ilm-btn-issue" id="ilm-issue-btn">
                Issue Book
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default IssueLoanModal;
