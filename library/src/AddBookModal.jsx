import { useState, useRef } from 'react';
import './AddBookModal.css';

/* ─── Inline icons ───────────────────────────────────── */
function Icon({ name, size = 18 }) {
  const p = {
    close:    (<><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>),
    person:   (<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>),
    calendar: (<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>),
    check:    (<><polyline points="20 6 9 17 4 12"/></>),
    fileImg:  (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></>),
    qr:       (<><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="5" y="5" width="3" height="3"/><rect x="16" y="5" width="3" height="3"/><rect x="5" y="16" width="3" height="3"/><path d="M14 14h3v3h-3zM17 17h3v3h-3zM14 20h3"/></>),
    chevDown: (<><polyline points="6 9 12 15 18 9"/></>),
    upload:   (<><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></>),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
}

const GENRES = [
  'Science', 'Fiction', 'Non-Fiction', 'History',
  'Self-Help', 'Business', 'Technology', 'Finance',
  'Sci-Fi', 'Biography', 'Philosophy',
];

/* ─── Main modal component ───────────────────────────── */
function AddBookModal({ onClose, onAdd }) {
  const fileInputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    title:   '',
    author:  '',
    isbn:    '',
    genre:   'Science',
    pubDate: '',
  });

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleFile = (file) => {
    if (!file) return;
    setCoverFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setCoverPreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (!form.title || !form.author || !form.isbn) return;
    if (onAdd) onAdd({ ...form, cover: coverPreview });
    onClose();
  };

  /* Close on overlay click */
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="abm-overlay" onClick={handleOverlayClick}>
      <div className="abm-modal" role="dialog" aria-modal="true" aria-labelledby="abm-title">

        {/* ── Header ── */}
        <div className="abm-header">
          <div>
            <h2 className="abm-title" id="abm-title">Add New Book</h2>
            <p className="abm-subtitle">Enter the bibliographic details for the new entry.</p>
          </div>
          <button className="abm-close-btn" onClick={onClose} id="abm-close-btn" aria-label="Close">
            <Icon name="close" size={16} />
          </button>
        </div>

        {/* ── Body ── */}
        <form className="abm-body" onSubmit={handleSubmit} noValidate>
          <div className="abm-columns">

            {/* Left column — fields */}
            <div className="abm-left">

              {/* Book Title */}
              <div className={`abm-field${submitted && !form.title ? ' abm-field-err' : ''}`}>
                <label className="abm-label" htmlFor="abm-book-title">BOOK TITLE</label>
                <input
                  id="abm-book-title"
                  type="text"
                  className="abm-input"
                  placeholder="e.g. The Shadow of the Wind"
                  value={form.title}
                  onChange={set('title')}
                />
                {submitted && !form.title && (
                  <span className="abm-err-msg">Title is required</span>
                )}
              </div>

              {/* Author */}
              <div className={`abm-field${submitted && !form.author ? ' abm-field-err' : ''}`}>
                <label className="abm-label" htmlFor="abm-author">AUTHOR</label>
                <div className="abm-input-wrap">
                  <span className="abm-input-icon"><Icon name="person" size={15} /></span>
                  <input
                    id="abm-author"
                    type="text"
                    className="abm-input abm-input-icon-pad"
                    placeholder="Full name"
                    value={form.author}
                    onChange={set('author')}
                  />
                </div>
                {submitted && !form.author && (
                  <span className="abm-err-msg">Author is required</span>
                )}
              </div>

              {/* ISBN + Genre row */}
              <div className="abm-row">
                <div className={`abm-field${submitted && !form.isbn ? ' abm-field-err' : ''}`}>
                  <label className="abm-label" htmlFor="abm-isbn">ISBN</label>
                  <input
                    id="abm-isbn"
                    type="text"
                    className="abm-input"
                    placeholder="13-digit code"
                    maxLength={17}
                    value={form.isbn}
                    onChange={set('isbn')}
                  />
                  {submitted && !form.isbn && (
                    <span className="abm-err-msg">ISBN is required</span>
                  )}
                </div>

                <div className="abm-field">
                  <label className="abm-label" htmlFor="abm-genre">GENRE</label>
                  <div className="abm-select-wrap">
                    <select
                      id="abm-genre"
                      className="abm-select"
                      value={form.genre}
                      onChange={set('genre')}
                    >
                      {GENRES.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                    <span className="abm-select-arrow">
                      <Icon name="chevDown" size={14} />
                    </span>
                  </div>
                </div>
              </div>

              {/* Publication Date */}
              <div className="abm-field">
                <label className="abm-label" htmlFor="abm-pub-date">PUBLICATION DATE</label>
                <div className="abm-input-wrap">
                  <span className="abm-input-icon"><Icon name="calendar" size={15} /></span>
                  <input
                    id="abm-pub-date"
                    type="date"
                    className="abm-input abm-input-icon-pad"
                    value={form.pubDate}
                    onChange={set('pubDate')}
                  />
                </div>
              </div>

            </div>{/* /abm-left */}

            {/* Right column — cover upload */}
            <div className="abm-right">
              <p className="abm-label">UPLOAD COVER</p>
              <div
                className={`abm-drop-zone${dragging ? ' dragging' : ''}${coverPreview ? ' has-preview' : ''}`}
                onDragEnter={(e) => { e.preventDefault(); setDragging(true); }}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                id="abm-drop-zone"
              >
                {coverPreview ? (
                  <img src={coverPreview} alt="Book cover preview" className="abm-cover-preview" />
                ) : (
                  <>
                    <div className="abm-drop-icon">
                      <Icon name="fileImg" size={30} />
                    </div>
                    <p className="abm-drop-main">Drag-and-drop cover here</p>
                    <p className="abm-drop-or">
                      or{' '}
                      <button
                        type="button"
                        className="abm-browse-link"
                        onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                        id="abm-browse-btn"
                      >
                        browse files
                      </button>
                    </p>
                    <p className="abm-drop-hint">
                      Supports JPG, PNG up to 5MB. Recommended ratio 2:3.
                    </p>
                  </>
                )}
              </div>
              {coverFile && (
                <p className="abm-file-name">{coverFile.name}</p>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png"
                className="abm-hidden-input"
                id="abm-file-input"
                onChange={(e) => handleFile(e.target.files[0])}
              />
            </div>

          </div>{/* /abm-columns */}

          {/* ── Footer ── */}
          <div className="abm-footer">
            <button type="button" className="abm-btn-cancel" onClick={onClose} id="abm-cancel-btn">
              Cancel
            </button>
            <button type="submit" className="abm-btn-add" id="abm-add-btn">
              Add Book
              <span className="abm-btn-check"><Icon name="check" size={14} /></span>
            </button>
          </div>

        </form>
      </div>

      {/* Auto-fill ISBN FAB */}
      <div className="abm-isbn-fab" id="abm-isbn-fab">
        <div className="abm-isbn-fab-icon">
          <Icon name="qr" size={18} />
        </div>
        <div className="abm-isbn-fab-text">
          <span className="abm-isbn-fab-title">Auto-fill via ISBN?</span>
          <span className="abm-isbn-fab-sub">Scanning enabled</span>
        </div>
      </div>

    </div>
  );
}

export default AddBookModal;
