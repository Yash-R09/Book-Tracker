import { useEffect, useState, useRef } from 'react';
import { useLibrary } from '../context/LibraryContext';
import ProgressBar from '../components/ProgressBar';
import RatingStars from '../components/RatingStars';
import { Link } from 'react-router-dom';

const TAB_IDS = [
  ['reading', 'Reading'],
  ['completed', 'Completed'],
  ['to-read', 'Want to Read']
];

const MyBooksPage = () => {
  const {
    myBooks,
    updateProgress,
    updateStatus,
    rateBook,
    toggleFavourite,
    updateDue,
    removeFromLibrary
  } = useLibrary();

  const [dueState, setDueState] = useState({});
  const [activeTab, setActiveTab] = useState('reading');
  const [toast, setToast] = useState(null);
  const [toastOpaque, setToastOpaque] = useState(true);
  const [highlightedLibraryId, setHighlightedLibraryId] = useState(null);

  const bookListTopRef = useRef(null);
  const progressTransitionTimeoutRef = useRef(null);
  const highlightClearTimeoutRef = useRef(null);
  const toastTimeoutsRef = useRef([]);

  const clearToastTimers = () => {
    toastTimeoutsRef.current.forEach(clearTimeout);
    toastTimeoutsRef.current = [];
  };

  const showToastMessage = (message) => {
    clearToastTimers();
    setToastOpaque(true);
    setToast(message);
    const fadeAt = setTimeout(() => setToastOpaque(false), 1700);
    const removeAt = setTimeout(() => {
      setToast(null);
      toastTimeoutsRef.current = [];
    }, 2000);
    toastTimeoutsRef.current = [fadeAt, removeAt];
  };

  useEffect(() => {
    return () => {
      if (progressTransitionTimeoutRef.current) {
        clearTimeout(progressTransitionTimeoutRef.current);
      }
      if (highlightClearTimeoutRef.current) {
        clearTimeout(highlightClearTimeoutRef.current);
      }
      clearToastTimers();
    };
  }, []);

  useEffect(() => {
    const initial = {};
    myBooks.forEach((item) => {
      if (!item.book?._id) return;
      initial[item.book._id] = {
        dueDate: item.dueDate
          ? new Date(item.dueDate).toISOString().slice(0, 10)
          : '',
        dueNote: item.dueNote || ''
      };
    });
    setDueState(initial);
  }, [myBooks]);

  const handleProgressChange = async (bookId, field, value, item) => {
    const payload = {};
    const nextPage =
      field === 'page' ? Number(value) || 0 : Number(item.currentPage) || 0;
    const nextChapter =
      field === 'chapter'
        ? Number(value) || 0
        : Number(item.currentChapter) || 0;

    if (field === 'page') {
      payload.currentPage = nextPage;
      payload.currentChapter = item.currentChapter;
    } else {
      payload.currentChapter = nextChapter;
      payload.currentPage = item.currentPage;
    }

    const totalPages = item.book?.totalPages ?? null;
    let nextStatus = null;
    if (typeof totalPages === 'number' && totalPages > 0 && nextPage >= totalPages) {
      nextStatus = 'completed';
    } else if (item.status === 'to-read' && nextPage > 0) {
      nextStatus = 'reading';
    }

    await updateProgress(bookId, payload);
    if (nextStatus && nextStatus !== item.status) {
      await updateStatus(bookId, nextStatus);

      if (progressTransitionTimeoutRef.current) {
        clearTimeout(progressTransitionTimeoutRef.current);
      }
      progressTransitionTimeoutRef.current = setTimeout(() => {
        progressTransitionTimeoutRef.current = null;
        setActiveTab(nextStatus);
        showToastMessage(
          nextStatus === 'reading'
            ? `${String.fromCodePoint(0x1f4d6)} Moved to Reading`
            : `${String.fromCodePoint(0x2705)} Moved to Completed`
        );
        bookListTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (highlightClearTimeoutRef.current) {
          clearTimeout(highlightClearTimeoutRef.current);
        }
        setHighlightedLibraryId(item._id);
        highlightClearTimeoutRef.current = setTimeout(() => {
          setHighlightedLibraryId(null);
          highlightClearTimeoutRef.current = null;
        }, 1000);
      }, 300);
    }
  };

  const handleStatusChange = (bookId, status) => {
    updateStatus(bookId, status);
    setActiveTab(status);
  };

  const handleRatingChange = (bookId, value) => {
    rateBook(bookId, value);
  };

  const handleDueInputChange = (bookId, field, value) => {
    setDueState((prev) => ({
      ...prev,
      [bookId]: {
        ...(prev[bookId] || {}),
        [field === 'date' ? 'dueDate' : 'dueNote']: value
      }
    }));
  };

  const handleDueSave = (bookId) => {
    const state = dueState[bookId] || {};
    const payload = {};
    if (state.dueDate) payload.dueDate = state.dueDate;
    if (typeof state.dueNote !== 'undefined') payload.dueNote = state.dueNote;
    updateDue(bookId, payload);
  };

  const filteredMyBooks = myBooks.filter((item) => item.status === activeTab);

  const formatDueShort = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  const isOverdue = (dateStr) => {
    if (!dateStr) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const d = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(d.getTime())) return false;
    return d < today;
  };

  return (
    <div className="bg-background text-on-surface font-body paper-grain min-h-screen">
      <aside className="w-72 fixed left-0 top-0 h-full z-40 bg-[#2e0900] dark:bg-[#1a0500] shadow-xl pt-24 border-r border-amber-900/20 hidden md:block leather-texture-library">
        <div className="px-6 mb-10">
          <p className="font-serif text-xl text-[#c9a84c]">Head Curator</p>
          <p className="font-sans uppercase tracking-widest text-[10px] text-[#f5ecd7]/60">
            Private Collection • Est. 1894
          </p>
        </div>
        <nav className="flex flex-col">
          <Link
            className="flex items-center gap-4 px-6 py-4 text-[#f5ecd7]/60 hover:bg-[#4a1c0a]/50 hover:text-[#f5ecd7] transition-all duration-500"
            to="/"
          >
            <span className="material-symbols-outlined">explore</span>
            <span className="font-sans uppercase tracking-widest text-xs">Discover</span>
          </Link>
          <Link
            className="flex items-center gap-4 px-6 py-4 bg-[#4a1c0a] text-[#c9a84c] border-l-4 border-[#c9a84c] transition-all duration-500"
            to="/my-books"
          >
            <span className="material-symbols-outlined">import_contacts</span>
            <span className="font-sans uppercase tracking-widest text-xs">My Library</span>
          </Link>
          <Link
            className="flex items-center gap-4 px-6 py-4 text-[#f5ecd7]/60 hover:bg-[#4a1c0a]/50 hover:text-[#f5ecd7] transition-all duration-500"
            to="/favourites"
          >
            <span className="material-symbols-outlined">auto_stories</span>
            <span className="font-sans uppercase tracking-widest text-xs">Favorites</span>
          </Link>
        </nav>
      </aside>

      <main className="md:ml-72 pt-10 px-6 pb-20 max-w-6xl mx-auto">
        <header className="mb-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-headline text-5xl text-inverse-on-surface tracking-tight mb-2">
                Private Holdings
              </h2>
              <p className="font-serif italic text-surface-container-low/80">
                Curated on the 14th of October, MDCCCXCIV
              </p>
            </div>
            <button className="bg-primary text-[#c9a84c] flex items-center gap-2 px-6 py-3 rounded-full shadow-lg hover:opacity-80 transition-all border-t border-surface-tint/20 group" type="button">
              <span className="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">
                edit_note
              </span>
              <span className="font-sans uppercase tracking-widest text-[10px] font-bold">
                New Entry
              </span>
            </button>
          </div>

          <div className="flex gap-1 items-end border-b border-outline-variant/30">
            {TAB_IDS.map(([id, label]) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  className={
                    isActive
                      ? 'px-8 py-4 bg-surface-container-high rounded-t-xl border-t border-x border-outline-variant/40 relative -mb-px z-10 font-headline italic text-primary'
                      : 'px-8 py-3 bg-surface-container-low rounded-t-lg border-t border-x border-outline-variant/20 font-headline italic text-on-surface-variant hover:bg-surface-container-high transition-colors'
                  }
                  type="button"
                  onClick={() => setActiveTab(id)}
                >
                  {label}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary"></div>
                  )}
                </button>
              );
            })}
          </div>
        </header>

        {myBooks.length === 0 && (
          <p className="text-on-surface-variant">You have not added any books yet.</p>
        )}

        <section ref={bookListTopRef} className="space-y-6 scroll-mt-24">
          {filteredMyBooks.map((item) => {
            const bookId = item.book?._id;
            if (!bookId) return null;

            const dueDate = dueState[bookId]?.dueDate || '';
            const overdue = item.status !== 'completed' && isOverdue(dueDate);
            const showCurrent = item.status === 'reading';
            const isHighlighted = highlightedLibraryId === item._id;

            return (
              <div
                key={item._id}
                className={`group bg-surface rounded-lg p-6 flex flex-col md:flex-row items-center gap-8 border hover:border-outline-variant/20 hover:bg-surface-container-low transition-all duration-500 shadow-sm ${
                  isHighlighted
                    ? 'border-[#c9a84c]/60 ring-2 ring-[#c9a84c]/70 shadow-[0_0_28px_rgba(201,168,76,0.35)]'
                    : 'border-transparent'
                }`}
              >
                <div className="relative flex-shrink-0">
                  <img
                    alt={item.book?.title || 'Book Cover'}
                    className="w-32 h-48 object-cover rounded shadow-md transform group-hover:scale-105 transition-transform duration-500"
                    src={item.book?.coverImage}
                  />
                  {showCurrent && (
                    <div className="absolute -top-2 -left-2 bg-tertiary text-white text-[10px] font-sans uppercase tracking-tighter px-2 py-1 rounded rotate-[-5deg] shadow-sm">
                      Current
                    </div>
                  )}
                </div>

                <div className="flex-grow space-y-4 w-full">
                  <div className="flex justify-between items-start gap-6">
                    <div>
                      <h3 className="font-headline text-3xl text-primary">
                        {item.book?.title}
                      </h3>
                      <p className="font-serif italic text-on-surface-variant">
                        by {item.book?.author}
                      </p>
                    </div>

                    <div className="text-right">
                      <p
                        className={`font-sans uppercase tracking-widest text-[10px] ${
                          overdue ? 'text-error' : 'text-outline'
                        }`}
                      >
                        {overdue ? 'Overdue' : 'Due Back'}
                      </p>
                      <p className={`font-serif text-sm ${overdue ? 'text-error' : ''}`}>
                        {formatDueShort(dueDate) || '—'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-end">
                      <span className="font-sans uppercase tracking-widest text-[10px] font-bold text-on-tertiary-container">
                        Reading Progress
                      </span>
                      <span className="font-serif italic text-sm">
                        {(item.percentCompleted || 0).toFixed(0)}% Complete
                      </span>
                    </div>

                    <ProgressBar value={item.percentCompleted || 0} />
                  </div>

                  <div className="grid gap-4 md:grid-cols-3 items-end">
                    <div className="md:col-span-1">
                      <label className="block font-sans uppercase tracking-widest text-[10px] text-outline mb-2">
                        Status
                      </label>
                      <select
                        className="input"
                        value={item.status}
                        onChange={(e) => handleStatusChange(bookId, e.target.value)}
                      >
                        <option value="to-read">To Read</option>
                        <option value="reading">Reading</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>

                    <div className="md:col-span-2 grid grid-cols-2 gap-2">
                      <div>
                        <div className="mb-2 flex items-end justify-between gap-2">
                          <label className="block font-sans uppercase tracking-widest text-[10px] text-outline">
                            Current Page
                          </label>
                          {item.book?.totalPages ? (
                            <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
                              PAGE {item.currentPage || 0} OF {item.book.totalPages}
                            </span>
                          ) : null}
                        </div>
                        <input
                          type="number"
                          className="input"
                          min="0"
                          value={item.currentPage || ''}
                          onChange={(e) =>
                            handleProgressChange(bookId, 'page', e.target.value, item)
                          }
                        />
                      </div>
                      <div>
                        <div className="mb-2 flex items-end justify-between gap-2">
                          <label className="block font-sans uppercase tracking-widest text-[10px] text-outline">
                            Current Chapter
                          </label>
                          {(item.totalChapters || item.book?.totalChapters) && (
                            <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
                              Chapter {item.currentChapter || 0} of{' '}
                              {item.totalChapters || item.book?.totalChapters}
                            </span>
                          )}
                        </div>
                        <input
                          type="number"
                          className="input"
                          min="0"
                          value={item.currentChapter || ''}
                          onChange={(e) =>
                            handleProgressChange(
                              bookId,
                              'chapter',
                              e.target.value,
                              item
                            )
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3 items-start">
                    <div className="md:col-span-1">
                      <label className="block font-sans uppercase tracking-widest text-[10px] text-outline mb-2">
                        Rating
                      </label>
                      <RatingStars
                        value={item.rating || 0}
                        onChange={(val) => handleRatingChange(bookId, val)}
                      />
                    </div>

                    <div className="md:col-span-2 grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-sans uppercase tracking-widest text-[10px] text-outline mb-2">
                          Due Date
                        </label>
                        <input
                          type="date"
                          className="input"
                          value={dueState[bookId]?.dueDate || ''}
                          onChange={(e) =>
                            handleDueInputChange(bookId, 'date', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <label className="block font-sans uppercase tracking-widest text-[10px] text-outline mb-2">
                          Due Note
                        </label>
                        <input
                          type="text"
                          className="input"
                          value={dueState[bookId]?.dueNote || ''}
                          onChange={(e) =>
                            handleDueInputChange(bookId, 'note', e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => handleDueSave(bookId)}
                      className="px-6 py-2 bg-primary text-[#c9a84c] font-sans uppercase tracking-widest text-[10px] font-bold rounded hover:opacity-90 transition-all"
                    >
                      Set Due Date
                    </button>

                    <div className="flex items-center gap-2">
                      <Link
                        className="p-3 rounded-full border border-outline-variant/30 hover:bg-primary hover:text-white transition-colors"
                        to={`/books/${bookId}`}
                        aria-label="Open details"
                      >
                        <span className="material-symbols-outlined text-lg">auto_stories</span>
                      </Link>
                      <button
                        className="p-3 rounded-full border border-outline-variant/30 hover:bg-secondary hover:text-white transition-colors"
                        type="button"
                        onClick={() => toggleFavourite(bookId)}
                        aria-label="Toggle favourite"
                      >
                        <span
                          className="material-symbols-outlined text-lg"
                          style={{
                            fontVariationSettings: `'FILL' ${
                              item.isFavourite ? 1 : 0
                            }, 'wght' 400, 'GRAD' 0, 'opsz' 24`
                          }}
                        >
                          bookmark
                        </span>
                      </button>
                      <button
                        className="p-3 rounded-full border border-outline-variant/30 hover:bg-error hover:text-white transition-colors"
                        type="button"
                        onClick={() => removeFromLibrary(bookId)}
                        aria-label="Remove from library"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-[#2e0900] text-[#f5ecd7] p-8 rounded-xl leather-texture-library shadow-lg relative overflow-hidden flex items-center justify-between">
            <div className="z-10 max-w-md">
              <span className="material-symbols-outlined text-[#c9a84c] text-4xl mb-4">
                history_edu
              </span>
              <h4 className="font-headline text-3xl mb-2">The Head Curator&apos;s Note</h4>
              <p className="font-serif italic opacity-80 leading-relaxed">
                &quot;One does not simply read these volumes; one enters into a covenant
                with the past.&quot;
              </p>
            </div>
            <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
              <span className="material-symbols-outlined text-[200px]">auto_stories</span>
            </div>
          </div>
        </section>
      </main>

      {toast ? (
        <div
          className={`fixed bottom-6 left-1/2 z-50 max-w-md -translate-x-1/2 rounded-lg border border-amber-900/35 bg-[#f5ecd7] px-6 py-3 text-center font-serif text-sm text-[#2e0900] shadow-lg transition-opacity duration-300 paper-grain ${
            toastOpaque ? 'opacity-100' : 'opacity-0'
          }`}
          role="status"
        >
          {toast}
        </div>
      ) : null}

      <footer className="w-full py-12 px-8 flex flex-col items-center gap-4 bg-[#f5ecd7] dark:bg-[#1c1917] text-[#2e0900] dark:text-[#f5ecd7] ornamental-divider-top">
        <div className="flex gap-8 mb-4">
          <Link
            className="font-serif italic text-sm text-stone-600 dark:text-stone-400 hover:text-amber-900 dark:hover:text-amber-200 transition-colors"
            to="/"
          >
            Catalog Rules
          </Link>
          <Link
            className="font-serif italic text-sm text-stone-600 dark:text-stone-400 hover:text-amber-900 dark:hover:text-amber-200 transition-colors underline decoration-amber-600"
            to="/"
          >
            Terms of Access
          </Link>
          <Link
            className="font-serif italic text-sm text-stone-600 dark:text-stone-400 hover:text-amber-900 dark:hover:text-amber-200 transition-colors"
            to="/"
          >
            Librarian Contact
          </Link>
        </div>
        <p className="font-serif italic text-sm opacity-60">
          © MDCCCXCIV The Private Collector’s Archive
        </p>
      </footer>
    </div>
  );
};

export default MyBooksPage;

