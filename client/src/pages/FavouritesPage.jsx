import { useLibrary } from '../context/LibraryContext';
import { Link } from 'react-router-dom';

const FavouritesPage = () => {
  const { myBooks, toggleFavourite } = useLibrary();

  const favourites = myBooks.filter((item) => item.isFavourite);

  return (
    <div className="bg-background font-body text-on-surface selection:bg-secondary-container/30 min-h-screen">
      <div className="fixed inset-0 grain-overlay z-50"></div>

      <aside className="w-72 fixed left-0 top-0 h-full z-40 bg-[#2e0900] dark:bg-[#1a0500] rounded-r-lg shadow-xl hidden md:flex flex-col">
        <div className="p-8 flex flex-col items-start gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#c9a84c]">
              <img
                className="w-full h-full object-cover"
                alt="close-up portrait of an elderly distinguished man with spectacles in a dark study setting, warm dramatic lighting"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdcGV5nuEQYMvSPqlnN7307xTir89utmo2Dx1Wx1A6sSf31Tg1b508AO-yYDrUQbz4M2zEFKhysDc39FsXY2ftoldTeWHfa6Rf7KZUUnqsT4hIvnWLvkHqNvD_e2QqI6FolZIf0gBPkOx3VEKLqBx558uC7zKVSdkfjNuAV76hCYuHD-Y296rpDIOJVX7883vZtWgNUZENt-a-S_-vqySZfWFJm7nB9O1kL_IakEjgwfkik27A4BTSMDKtP66eokVFLENWhAex4vU"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl text-[#c9a84c]">Head Curator</h3>
              <p className="font-sans uppercase tracking-widest text-[10px] text-[#f5ecd7]/60">
                Private Collection
              </p>
            </div>
          </div>
          <p className="font-sans uppercase tracking-widest text-[10px] text-[#c9a84c] mt-2">
            Est. 1894
          </p>
        </div>

        <nav className="flex-1 flex flex-col mt-4">
          <Link
            className="flex items-center gap-4 px-8 py-4 text-[#f5ecd7]/60 font-sans uppercase tracking-widest text-xs hover:bg-[#4a1c0a]/50 hover:text-[#f5ecd7] transition-all duration-500 ease-in-out"
            to="/"
          >
            <span className="material-symbols-outlined">explore</span>
            Discover
          </Link>
          <Link
            className="flex items-center gap-4 px-8 py-4 text-[#f5ecd7]/60 font-sans uppercase tracking-widest text-xs hover:bg-[#4a1c0a]/50 hover:text-[#f5ecd7] transition-all duration-500 ease-in-out"
            to="/my-books"
          >
            <span className="material-symbols-outlined">import_contacts</span>
            My Library
          </Link>
          <Link
            className="flex items-center gap-4 px-8 py-4 bg-[#4a1c0a] text-[#c9a84c] rounded-none border-l-4 border-[#c9a84c] font-sans uppercase tracking-widest text-xs transition-all duration-500 ease-in-out"
            to="/favourites"
          >
            <span className="material-symbols-outlined">auto_stories</span>
            Favorites
          </Link>
        </nav>
      </aside>

      <main className="md:ml-72 pt-24 pb-20 px-8 min-h-screen relative z-[2]">
        <section className="max-w-6xl mx-auto mb-16 relative">
          <div className="flex flex-col gap-2 border-l-4 border-secondary pl-6 py-4">
            <span className="font-sans uppercase tracking-[0.2em] text-xs text-secondary/70">
              Curated Selection
            </span>
            <h2 className="font-headline text-5xl md:text-6xl text-primary leading-tight">
              Treasured Manuscripts
            </h2>
            <div className="w-32 h-px bg-outline-variant mt-4"></div>
          </div>
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none hidden lg:block">
            <span
              className="material-symbols-outlined text-[12rem]"
              style={{ fontVariationSettings: `'FILL' 1` }}
            >
              auto_stories
            </span>
          </div>
        </section>

        {favourites.length === 0 ? (
          <div className="max-w-6xl mx-auto">
            <p className="text-on-surface-variant">You have no favourite books yet.</p>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {favourites.map((item) => {
              const bookId = item.book?._id;
              if (!bookId) return null;

              return (
                <div
                  key={item._id}
                  className="group relative bg-surface-container border border-outline-variant/20 rounded-lg p-6 flex flex-col gap-6 transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(117,91,0,0.3)] hover:scale-[1.02] hover:bg-surface"
                >
                  <div className="absolute top-0 right-8 w-8 h-24 bg-error flex items-end justify-center pb-2 ribbon-notch wax-seal z-10 transition-transform duration-500 group-hover:-translate-y-1">
                    <span
                      className="material-symbols-outlined text-surface text-lg mb-1"
                      style={{ fontVariationSettings: `'FILL' 1` }}
                    >
                      star
                    </span>
                  </div>

                  <div className="relative w-full aspect-[3/4] overflow-hidden rounded-sm shadow-lg">
                    <img
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700"
                      alt={item.book?.title || 'Book cover'}
                      src={item.book?.coverImage}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-40 group-hover:opacity-20 transition-opacity"></div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <h3 className="font-headline text-2xl text-primary leading-tight group-hover:text-secondary transition-colors">
                        {item.book?.title}
                      </h3>
                      <span className="font-sans font-bold text-xs text-secondary/80">
                        ★
                      </span>
                    </div>

                    <p className="font-body text-sm text-on-surface-variant line-clamp-3 leading-relaxed">
                      {item.book?.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-outline-variant/30 pt-4 gap-3">
                      <span className="font-sans uppercase tracking-widest text-[10px] text-on-tertiary-container bg-tertiary-fixed px-3 py-1 rounded-full">
                        Favourite
                      </span>

                      <div className="flex items-center gap-3">
                        <Link
                          className="text-secondary hover:text-primary-container transition-colors flex items-center gap-2 text-sm font-medium"
                          to={`/books/${bookId}`}
                        >
                          Consult{' '}
                          <span className="material-symbols-outlined text-base">
                            arrow_right_alt
                          </span>
                        </Link>

                        <button
                          type="button"
                          onClick={() => toggleFavourite(bookId)}
                          className="text-stone-600 dark:text-stone-400 hover:text-amber-900 dark:hover:text-amber-200 underline decoration-amber-600 transition-all duration-300 text-sm font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <footer className="md:ml-72 bg-[#f5ecd7] dark:bg-[#1c1917] w-full md:w-auto py-12 px-8 flex flex-col items-center gap-4 relative overflow-hidden border-t-2 border-primary/5">
        <div className="w-full max-w-sm flex items-center justify-center gap-4 mb-4 opacity-30">
          <div className="h-px bg-primary flex-1"></div>
          <span className="material-symbols-outlined text-primary text-xl">history_edu</span>
          <div className="h-px bg-primary flex-1"></div>
        </div>
        <p className="font-serif italic text-sm text-[#2e0900] dark:text-[#f5ecd7]">
          © MDCCCXCIV The Private Collector’s Archive
        </p>
        <div className="flex flex-wrap justify-center gap-8 font-serif italic text-sm">
          <Link
            className="text-stone-600 dark:text-stone-400 hover:text-amber-900 dark:hover:text-amber-200 underline decoration-amber-600 transition-all duration-300"
            to="/"
          >
            Catalog Rules
          </Link>
          <Link
            className="text-stone-600 dark:text-stone-400 hover:text-amber-900 dark:hover:text-amber-200 transition-all duration-300"
            to="/"
          >
            Terms of Access
          </Link>
          <Link
            className="text-stone-600 dark:text-stone-400 hover:text-amber-900 dark:hover:text-amber-200 transition-all duration-300"
            to="/"
          >
            Librarian Contact
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default FavouritesPage;

