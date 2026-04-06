import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useLibrary } from '../context/LibraryContext';
import RatingStars from '../components/RatingStars';

const BookDetailsPage = () => {
  const { id } = useParams();
  const { myBooks, addToLibrary, rateBook } = useLibrary();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  const progress = myBooks.find((item) => item.book && item.book._id === id);
  const ratingValue = progress?.rating || 0;

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(`/books/${id}`);
        setBook(res.data);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const handleAdd = async () => {
    await addToLibrary(id);
  };

  const handleRate = async (value) => {
    await rateBook(id, value);
  };

  const handleClearRating = async () => {
    await rateBook(id, null);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-6">
        <p>Loading...</p>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-6">
        <p>Book not found.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <div className="flex flex-col gap-6 md:flex-row">
        <img
          src={book.coverImage}
          alt={book.title}
          className="h-72 w-52 rounded-md object-cover shadow-md"
        />
        <div className="flex-1">
          <h1 className="mb-2 text-3xl font-semibold text-gray-900">{book.title}</h1>
          <p className="mb-1 text-lg text-secondary">by {book.author}</p>
          <p className="mb-1 text-sm uppercase tracking-wide text-gray-500">
            {book.category}
          </p>
          <p className="mb-2 text-sm text-gray-600">
            {book.totalPages ? `${book.totalPages} pages` : ''}
            {book.totalPages && book.totalChapters ? ' • ' : ''}
            {!book.totalPages && book.totalChapters ? '' : null}
            {book.totalChapters ? `${book.totalChapters} chapters` : ''}
          </p>
          {typeof book.averageRating === 'number' && (
            <p className="mb-2 text-sm text-gray-700">
              Average rating: {book.averageRating.toFixed(1)}/5
            </p>
          )}
          <p className="mb-4 text-gray-700">{book.description}</p>
          {book.summary && (
            <div className="mb-4 rounded-md bg-gray-50 p-3 text-sm leading-relaxed text-gray-800 whitespace-pre-line">
              {book.summary}
            </div>
          )}
          <div className="mb-4 flex items-center space-x-3">
            <span className="text-sm font-medium text-gray-700">Your rating:</span>
            <RatingStars value={ratingValue} onChange={handleRate} />
            {ratingValue > 0 && (
              <button
                type="button"
                onClick={handleClearRating}
                className="btn-secondary text-xs"
              >
                Clear Rating
              </button>
            )}
          </div>
          <button
            onClick={handleAdd}
            className="btn-primary"
          >
            {progress ? 'In My Books' : 'Add to My Books'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPage;

