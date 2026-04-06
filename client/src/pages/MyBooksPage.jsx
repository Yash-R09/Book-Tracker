import { useEffect, useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import ProgressBar from '../components/ProgressBar';
import RatingStars from '../components/RatingStars';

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

  const handleProgressChange = (bookId, field, value, item) => {
    const payload = {};
    if (field === 'page') {
      payload.currentPage = Number(value) || 0;
      payload.currentChapter = item.currentChapter;
    } else {
      payload.currentChapter = Number(value) || 0;
      payload.currentPage = item.currentPage;
    }
    updateProgress(bookId, payload);
  };

  const handleStatusChange = (bookId, status) => {
    updateStatus(bookId, status);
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

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="mb-4 text-2xl font-semibold text-gray-800">My Books</h1>
      {myBooks.length === 0 && (
        <p className="text-gray-500">You have not added any books yet.</p>
      )}
      <div className="space-y-4">
        {myBooks.map((item) => (
          <div
            key={item._id}
            className="card flex flex-col gap-4 md:flex-row"
          >
            <img
              src={item.book?.coverImage}
              alt={item.book?.title}
              className="h-40 w-28 rounded-md object-cover shadow-md"
            />
            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {item.book?.title}
                  </h2>
                  <p className="text-sm text-secondary">by {item.book?.author}</p>
                </div>
                <button
                  onClick={() => toggleFavourite(item.book._id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    item.isFavourite
                      ? 'bg-accent text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                >
                  {item.isFavourite ? '★ Favourite' : '☆ Favourite'}
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Status
                  </label>
                  <select
                    className="input"
                    value={item.status}
                    onChange={(e) =>
                      handleStatusChange(item.book._id, e.target.value)
                    }
                  >
                    <option value="to-read">To Read</option>
                    <option value="reading">Reading</option>
                    <option value="completed">Completed</option>
                  </select>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-700">
                        Current Page
                      </label>
                      <input
                        type="number"
                        className="input"
                        min="0"
                        value={item.currentPage || ''}
                        onChange={(e) =>
                          handleProgressChange(
                            item.book._id,
                            'page',
                            e.target.value,
                            item
                          )
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700">
                        Current Chapter
                      </label>
                      <input
                        type="number"
                        className="input"
                        min="0"
                        value={item.currentChapter || ''}
                        onChange={(e) =>
                          handleProgressChange(
                            item.book._id,
                            'chapter',
                            e.target.value,
                            item
                          )
                        }
                      />
                    </div>
                  </div>
                  <ProgressBar value={item.percentCompleted || 0} />
                </div>

                <div className="space-y-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Rating
                    </label>
                    <RatingStars
                      value={item.rating || 0}
                      onChange={(val) => handleRatingChange(item.book._id, val)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Due Date
                    </label>
                    <input
                      type="date"
                      className="input"
                      value={dueState[item.book._id]?.dueDate || ''}
                      onChange={(e) =>
                        handleDueInputChange(
                          item.book._id,
                          'date',
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Due Note
                    </label>
                    <textarea
                      rows={2}
                      className="input"
                      value={dueState[item.book._id]?.dueNote || ''}
                      onChange={(e) =>
                        handleDueInputChange(
                          item.book._id,
                          'note',
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDueSave(item.book._id)}
                    className="btn-primary mt-1 text-xs"
                  >
                    Set Due Date
                  </button>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => removeFromLibrary(item.book._id)}
                  className="btn-secondary text-xs"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBooksPage;

