import { useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import BookCard from '../components/BookCard';

const HomePage = () => {
  const { books } = useLibrary();
  const [filter, setFilter] = useState('all');

  const filteredBooks =
    filter === 'all' ? books : books.filter((b) => b.category === filter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">Library</h1>
        <div className="space-x-2">
          <button
            onClick={() => setFilter('all')}
            className={`btn px-3 py-1 text-sm ${
              filter === 'all'
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('technical')}
            className={`btn px-3 py-1 text-sm ${
              filter === 'technical'
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            Technical
          </button>
          <button
            onClick={() => setFilter('novel')}
            className={`btn px-3 py-1 text-sm ${
              filter === 'novel'
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            Novel
          </button>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredBooks.map((book) => (
          <BookCard key={book._id} book={book} />
        ))}
      </div>
      {filteredBooks.length === 0 && (
        <p className="mt-8 text-center text-gray-500">No books found.</p>
      )}
    </div>
  );
};

export default HomePage;

