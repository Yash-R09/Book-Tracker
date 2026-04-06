import { Link } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import { useAuth } from '../context/AuthContext';

const BookCard = ({ book }) => {
  const { addToLibrary, myBooks } = useLibrary();
  const { user } = useAuth();

  const inLibrary = myBooks.some((item) => item.book && item.book._id === book._id);

  const handleAdd = async () => {
    if (!user) return;
    await addToLibrary(book._id);
  };

  const pageParts = [];
  if (book.totalPages) {
    pageParts.push(`${book.totalPages} pages`);
  }
  if (book.totalChapters) {
    pageParts.push(`${book.totalChapters} chapters`);
  }
  const pageInfo = pageParts.join(' • ');

  const averageRating = typeof book.averageRating === 'number' ? book.averageRating : null;
  const rounded = averageRating ? Math.round(averageRating * 2) / 2 : 0;

  return (
    <div className="group relative bg-surface-container border border-outline-variant/20 rounded-lg p-6 flex flex-col gap-6 transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(117,91,0,0.3)] hover:scale-[1.02] hover:bg-surface">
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
          src={book.coverImage}
          alt={book.title}
          className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-40 group-hover:opacity-20 transition-opacity"></div>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        <div className="flex justify-between items-start gap-3">
          <h3 className="font-headline text-2xl text-primary leading-tight group-hover:text-secondary transition-colors">
            {book.title}
          </h3>
          <span className="font-sans font-bold text-xs text-secondary/80">
            {averageRating ? `${averageRating.toFixed(1)}/5` : '—'}
          </span>
        </div>

        <p className="font-serif italic text-on-surface-variant text-sm">by {book.author}</p>

        {pageInfo && (
          <p className="font-label text-[10px] uppercase tracking-widest text-outline">
            {pageInfo}
          </p>
        )}

        <div className="flex items-center gap-2">
          <span className="font-sans uppercase tracking-widest text-[10px] text-on-tertiary-container bg-tertiary-fixed px-3 py-1 rounded-full">
            {book.category}
          </span>
        </div>

        <div className="pt-1 bg-primary-container px-2 py-0.5 rounded-full inline-flex items-center gap-1 w-fit">
          {[1, 2, 3, 4, 5].map((star) => {
            const filled = rounded >= star - 0.25;
            return (
              <span
                key={star}
                className={
                  filled
                    ? 'material-symbols-outlined text-[#C9A84C]'
                    : 'material-symbols-outlined text-amber-900/40'
                }
                style={{ fontVariationSettings: `'FILL' 1` }}
              >
                star
              </span>
            );
          })}
          <span className="text-xs font-label text-surface-container-low/80 ml-2">
            {averageRating ? `(${averageRating.toFixed(1)} Rating)` : '(No ratings)'}
          </span>
        </div>

        <p className="font-body text-sm text-on-surface-variant line-clamp-3 leading-relaxed">
          {book.description}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-outline-variant/30 pt-4 gap-3">
          <Link
            to={`/books/${book._id}`}
            className="text-secondary hover:text-primary-container transition-colors flex items-center gap-2 text-sm font-medium"
          >
            Details <span className="material-symbols-outlined text-base">arrow_right_alt</span>
          </Link>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!user || inLibrary}
            className={`bg-primary text-secondary-fixed py-3 px-4 rounded-sm font-label uppercase tracking-widest text-xs shadow-md border-t border-surface-tint/20 flex justify-center items-center gap-2 hover:opacity-90 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed ${
              inLibrary ? 'hover:opacity-60' : ''
            }`}
          >
            <span className="material-symbols-outlined text-lg">bookmark_add</span>
            <span>{inLibrary ? 'In My Books' : 'Add Book'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;

