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

  const averageRating = book.averageRating || null;
  const rounded = averageRating ? Math.round(averageRating * 2) / 2 : 0;

  return (
    <div className="card flex flex-col">
      <img
        src={book.coverImage}
        alt={book.title}
        className="mb-3 h-48 w-full rounded object-cover"
      />
      <div className="flex flex-1 flex-col">
        <h3 className="mb-1 text-lg font-semibold">{book.title}</h3>
        <p className="text-sm text-secondary">by {book.author}</p>
        {pageInfo && (
          <p className="mb-1 text-xs text-gray-500">{pageInfo}</p>
        )}
        <span className="mb-2 inline-flex w-fit rounded-full bg-gray-100 px-2 py-0.5 text-xs uppercase tracking-wide text-gray-600">
          {book.category}
        </span>
        <div className="mb-2 flex items-center justify-between text-xs text-gray-600">
          <div className="flex items-center space-x-1">
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = rounded >= star - 0.25;
              return (
                <svg
                  key={star}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill={filled ? '#d69e2e' : '#e5e7eb'}
                  className="h-4 w-4"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              );
            })}
          </div>
          <span>
            {averageRating ? `${averageRating.toFixed(1)}/5` : 'No ratings'}
          </span>
        </div>
        <p className="mb-4 line-clamp-3 text-sm text-gray-600">{book.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <Link
            to={`/books/${book._id}`}
            className="text-sm font-medium text-primary hover:underline"
          >
            Details
          </Link>
          <button
            onClick={handleAdd}
            disabled={!user || inLibrary}
            className={`btn-primary text-xs ${
              inLibrary ? 'cursor-not-allowed bg-gray-400 hover:bg-gray-400' : ''
            }`}
          >
            {inLibrary ? 'In My Books' : 'Add Book'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;

