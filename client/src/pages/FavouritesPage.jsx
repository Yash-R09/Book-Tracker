import { useLibrary } from '../context/LibraryContext';

const FavouritesPage = () => {
  const { myBooks, toggleFavourite } = useLibrary();

  const favourites = myBooks.filter((item) => item.isFavourite);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="mb-4 text-2xl font-semibold text-gray-800">Favourites</h1>
      {favourites.length === 0 && (
        <p className="text-gray-500">You have no favourite books yet.</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {favourites.map((item) => (
          <div key={item._id} className="card flex flex-col">
            <img
              src={item.book?.coverImage}
              alt={item.book?.title}
              className="mb-3 h-48 w-full rounded object-cover"
            />
            <h2 className="text-lg font-semibold text-gray-900">
              {item.book?.title}
            </h2>
            <p className="text-sm text-secondary">by {item.book?.author}</p>
            <p className="mt-2 line-clamp-3 text-sm text-gray-600">
              {item.book?.description}
            </p>
            <button
              type="button"
              onClick={() => toggleFavourite(item.book._id)}
              className="btn-secondary mt-3 text-xs"
            >
              Remove from Favourites
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavouritesPage;

