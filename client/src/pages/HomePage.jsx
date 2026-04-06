import { useEffect, useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BookCard from '../components/BookCard';
import api from '../api/axios';

const HomePage = () => {
  const { books } = useLibrary();
  useAuth();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all'); // all | technical | novel
  const [curatorBook, setCuratorBook] = useState(null);
  const [curatorLoading, setCuratorLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCuratorsChoice = async () => {
      try {
        const res = await api.get('/books/curators-choice');
        setCuratorBook(res.data);
      } catch {
        setCuratorBook(null);
      } finally {
        setCuratorLoading(false);
      }
    };
    fetchCuratorsChoice();
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const searchFilteredBooks = normalizedQuery
    ? books.filter((b) => {
        const haystack = [
          b?.title,
          b?.author,
          b?.isbn,
          b?.category,
          b?.description
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(normalizedQuery);
      })
    : books;

  const filteredBooks =
    categoryFilter === 'all'
      ? searchFilteredBooks
      : searchFilteredBooks.filter((b) => b?.category === categoryFilter);

  return (
    <div className="bg-background text-on-surface font-body grainy-surface min-h-screen">
      <main className="pt-10 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-[2]">
        <section className="relative h-[400px] mb-12 rounded-xl overflow-hidden shadow-2xl flex items-center px-12 group">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="warm cozy library setting with mahogany shelves filled with antique leather bound books under soft warm ambient lighting"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuYfpKCXKW6JZray6kMy5WNmsLp4i0XJsBwkjOGQEPMzxo4FuZucyblMCqao0uQC69jQktjxkU7ix8hLqJLk8E_5-mnfjhoPZ_vVGqwK6jxqp_JgvBr9d_r9zQcCRxMYENCOs0V9KCSlH47hI0TtZVJZzSBEwB7HStfBsMIZo01LivW2Nq62oddH6gMTIc6t-QvMUo1Bopla0fz1xk3d6zESf8tUXKsy8xBbVAVYhHIaXlkCvqVpNfuII1_QSBSyRnw1NTN5e-Y3I"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/60 to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-display-lg text-5xl md:text-7xl font-headline text-surface-container-high mb-4 leading-tight">
              Your Reading Journey
            </h2>
            <p className="text-surface-variant font-serif italic text-lg opacity-90 max-w-md">
              Chronicle your private collection within the hallowed halls of our
              digital archive.
            </p>
          </div>
          <div className="absolute top-0 right-16 w-12 h-32 bg-tertiary-fixed shadow-lg flex justify-center pt-4 z-20">
            <span className="material-symbols-outlined text-on-tertiary-fixed">
              auto_stories
            </span>
          </div>
        </section>

        <section className="mb-16 flex flex-col items-center">
          <div className="w-full max-w-2xl bg-surface-container-low p-1 rounded-sm border-b-4 border-primary/20 shadow-lg">
            <div className="bg-surface-container-lowest border-2 border-outline-variant p-6 flex flex-col gap-2 relative">
              <label className="font-sans uppercase tracking-widest text-[10px] text-on-surface-variant/70 font-bold" htmlFor="catalogSearch">
                Search the Master Catalog
              </label>
              <div className="flex items-center border-b border-primary/30 pb-1 group focus-within:border-secondary transition-colors">
                <span className="material-symbols-outlined text-secondary mr-3">
                  search
                </span>
                <input
                  id="catalogSearch"
                  className="bg-transparent border-none focus:ring-0 w-full font-serif italic text-xl text-primary placeholder:text-outline-variant"
                  placeholder="Title, Author, or ISBN..."
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-12 bg-primary/10 rounded-r-lg border-y border-r border-primary/20 flex items-center justify-center">
                <div className="w-1 h-4 bg-primary/20 rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="ornamental-divider w-full mt-12 opacity-50"></div>
        </section>

        <section>
          <div className="flex justify-between items-end mb-8 px-2">
            <div>
              <h3 className="text-3xl font-headline text-primary">
                Newly Archived Volumes
              </h3>

              <div className="mt-4 inline-flex border border-outline-variant/60 bg-surface-container-lowest shadow-sm">
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  aria-pressed={categoryFilter === 'all'}
                  className={[
                    'px-4 py-2 font-sans uppercase tracking-widest text-[10px] border-r border-outline-variant/60 transition-colors',
                    categoryFilter === 'all'
                      ? 'bg-primary text-secondary-fixed-dim'
                      : 'text-primary hover:bg-surface-container-high'
                  ].join(' ')}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('technical')}
                  aria-pressed={categoryFilter === 'technical'}
                  className={[
                    'px-4 py-2 font-sans uppercase tracking-widest text-[10px] border-r border-outline-variant/60 transition-colors',
                    categoryFilter === 'technical'
                      ? 'bg-primary text-secondary-fixed-dim'
                      : 'text-primary hover:bg-surface-container-high'
                  ].join(' ')}
                >
                  Technical
                </button>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('novel')}
                  aria-pressed={categoryFilter === 'novel'}
                  className={[
                    'px-4 py-2 font-sans uppercase tracking-widest text-[10px] transition-colors',
                    categoryFilter === 'novel'
                      ? 'bg-primary text-secondary-fixed-dim'
                      : 'text-primary hover:bg-surface-container-high'
                  ].join(' ')}
                >
                  Novel
                </button>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 border border-outline-variant hover:bg-surface-container-high text-primary" type="button">
                <span className="material-symbols-outlined">grid_view</span>
              </button>
              <button className="p-2 border border-outline-variant hover:bg-surface-container-high text-primary/40" type="button">
                <span className="material-symbols-outlined">list</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {filteredBooks.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <p className="mt-10 text-center text-on-surface-variant">
              No books found.
            </p>
          )}
        </section>

        <section className="mt-24 grid md:grid-cols-2 gap-12 items-center bg-surface-container-low p-8 md:p-16 rounded-xl border border-outline-variant/30">
          <div className="order-2 md:order-1">
            <div className="inline-block px-3 py-1 bg-tertiary text-tertiary-fixed text-[10px] font-sans uppercase tracking-[0.2em] mb-6 shadow-md border-b border-white/10">
              Curator&apos;s Choice
            </div>

            {curatorLoading ? (
              <div className="animate-pulse">
                <div className="h-10 md:h-12 bg-surface-container-high rounded w-5/6 mb-4"></div>
                <div className="h-5 bg-surface-container-high rounded w-2/5 mb-6"></div>
                <div className="space-y-3 mb-8">
                  <div className="h-4 bg-surface-container-high rounded w-full"></div>
                  <div className="h-4 bg-surface-container-high rounded w-11/12"></div>
                  <div className="h-4 bg-surface-container-high rounded w-10/12"></div>
                </div>
                <div className="flex gap-6 items-center">
                  <div className="h-12 bg-surface-container-high rounded w-44"></div>
                  <div className="h-4 bg-surface-container-high rounded w-40"></div>
                </div>
              </div>
            ) : curatorBook ? (
              <>
                <h3 className="text-4xl md:text-5xl font-headline text-primary mb-3 leading-tight italic">
                  {curatorBook.title}
                </h3>
                <p className="font-serif italic text-on-surface-variant mb-6">
                  by {curatorBook.author}
                </p>
                <p className="text-on-surface-variant mb-8 leading-relaxed font-serif text-lg">
                  {curatorBook.description}
                </p>
                <div className="flex gap-6 items-center">
                  <button
                    className="px-8 py-3 bg-primary text-secondary-fixed-dim font-sans uppercase tracking-widest font-bold shadow-lg hover:shadow-xl transition-all"
                    type="button"
                    onClick={() => navigate(`/books/${curatorBook._id}`)}
                  >
                    Examine Volume
                  </button>
                  <span className="font-serif italic text-on-surface-variant/60 text-sm">
                    Limited Access Registry
                  </span>
                </div>
              </>
            ) : (
              <p className="text-on-surface-variant font-serif italic">
                No curator&apos;s choice available yet.
              </p>
            )}
          </div>
          <div className="order-1 md:order-2 relative">
            {curatorLoading ? (
              <div className="animate-pulse w-full">
                <div className="w-full aspect-[4/3] bg-surface-container-high shadow-2xl rotate-2 rounded"></div>
              </div>
            ) : curatorBook ? (
              <img
                className="w-full h-auto shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700"
                alt={curatorBook.title}
                src={curatorBook.coverImage}
              />
            ) : (
              <div className="w-full aspect-[4/3] bg-surface-container-high shadow-2xl rotate-2 rounded"></div>
            )}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-tertiary/90 backdrop-blur rounded-full flex items-center justify-center text-tertiary-fixed shadow-2xl border border-white/20">
              <span
                className="material-symbols-outlined text-3xl"
                style={{ fontVariationSettings: `'FILL' 1` }}
              >
                verified
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#f5ecd7] dark:bg-[#1c1917] text-[#2e0900] dark:text-[#f5ecd7] w-full py-12 px-8 flex flex-col items-center gap-4 border-t-4 border-double border-primary/10 relative z-[2]">
        <div className="flex flex-wrap justify-center gap-8 font-serif italic text-sm">
          <Link
            className="hover:text-amber-900 dark:hover:text-amber-200 transition-colors duration-300"
            to="/"
          >
            Catalog Rules
          </Link>
          <Link
            className="hover:text-amber-900 dark:hover:text-amber-200 transition-colors duration-300"
            to="/"
          >
            Terms of Access
          </Link>
          <Link
            className="hover:text-amber-900 dark:hover:text-amber-200 transition-colors duration-300"
            to="/"
          >
            Librarian Contact
          </Link>
        </div>
        <div className="ornamental-divider w-64 opacity-30 my-4"></div>
        <p className="font-serif italic text-sm text-stone-600 dark:text-stone-400">
          © MDCCCXCIV The Private Collector’s Archive
        </p>
      </footer>
    </div>
  );
};

export default HomePage;

