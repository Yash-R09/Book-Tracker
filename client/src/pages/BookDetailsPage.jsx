import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useLibrary } from '../context/LibraryContext';
import RatingStars from '../components/RatingStars';
import ProgressBar from '../components/ProgressBar';

const BookDetailsPage = () => {
  const { id } = useParams();
  const { myBooks, addToLibrary, rateBook, toggleFavourite } = useLibrary();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  const progress = myBooks.find((item) => item.book && item.book._id === id);
  const ratingValue = progress?.rating || 0;
  const currentPage = progress?.currentPage ?? null;
  const currentChapter = progress?.currentChapter ?? null;
  const totalPages = book?.totalPages ?? null;
  const totalChapters = progress?.totalChapters ?? book?.totalChapters ?? null;
  const percentCompleted = progress?.percentCompleted || 0;
  const inLibrary = Boolean(progress);
  const isFavourite = Boolean(progress?.isFavourite);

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

  const handleToggleFavourite = async () => {
    await toggleFavourite(id);
  };

  if (loading) {
    return (
      <div className="bg-background text-on-surface font-body paper-grain min-h-screen">
        <div className="mx-auto max-w-5xl px-4 py-10">
          <p className="text-on-surface-variant">Loading...</p>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="bg-background text-on-surface font-body paper-grain min-h-screen">
        <div className="mx-auto max-w-5xl px-4 py-10">
          <p className="text-on-surface-variant">Book not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-on-surface font-body paper-grain min-h-screen">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        <div className="bg-surface-container-low p-6 md:p-10 rounded-xl border border-outline-variant/30 shadow-[0_12px_40px_rgba(46,9,0,0.12)]">
          <div className="flex flex-col gap-8 md:flex-row">
            <div className="flex-shrink-0">
              <div className="bg-surface-container p-3 shadow-xl relative overflow-hidden">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="h-72 w-52 object-cover shadow-inner"
                />
                <div className="absolute inset-0 bg-primary/0"></div>
              </div>
            </div>

            <div className="flex-1">
              <p className="font-sans uppercase tracking-widest text-[10px] text-outline mb-2">
                {book.category}
              </p>
              <h1 className="font-headline text-4xl md:text-5xl text-primary tracking-tight mb-3 italic">
                {book.title}
              </h1>
              <p className="font-serif italic text-on-surface-variant mb-3">
                by {book.author}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-sm text-on-surface-variant mb-6">
                {(book.totalPages || book.totalChapters) && (
                  <span className="font-sans uppercase tracking-widest text-[10px] text-outline">
                    {book.totalPages ? `${book.totalPages} pages` : ''}
                    {book.totalPages && book.totalChapters ? ' • ' : ''}
                    {book.totalChapters ? `${book.totalChapters} chapters` : ''}
                  </span>
                )}
                {typeof book.averageRating === 'number' && (
                  <span className="font-sans uppercase tracking-widest text-[10px] text-outline">
                    Avg {book.averageRating.toFixed(1)}/5
                  </span>
                )}
              </div>

              <p className="text-on-surface-variant leading-relaxed mb-6 font-body">
                {book.description}
              </p>

              {book.summary && (
                <div className="mb-6 bg-surface-container-lowest border border-outline-variant/40 p-6">
                  <p className="font-sans uppercase tracking-widest text-[10px] text-outline mb-3">
                    Archivist&apos;s Summary
                  </p>
                  <div className="text-on-surface whitespace-pre-line leading-relaxed">
                    {book.summary}
                  </div>
                </div>
              )}

              <div className="grid gap-6 md:grid-cols-2">
                <div className="bg-surface-container-lowest border border-outline-variant/30 p-6">
                  <p className="font-sans uppercase tracking-widest text-[10px] text-outline mb-3">
                    Your Progress
                  </p>

                  {inLibrary ? (
                    <>
                      <div className="flex items-end justify-between mb-3">
                        <div className="text-sm text-on-surface-variant space-y-1">
                          <div>
                            <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
                              PAGE {typeof currentPage === 'number' ? currentPage : 0}
                              {totalPages ? ` OF ${totalPages}` : ''}
                            </span>
                          </div>
                          {totalChapters ? (
                            <div className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
                              Chapter {typeof currentChapter === 'number' ? currentChapter : 0} of{' '}
                              {totalChapters}
                            </div>
                          ) : null}
                        </div>
                        <span className="font-serif italic text-sm text-on-surface-variant">
                          {percentCompleted.toFixed(0)}% Complete
                        </span>
                      </div>
                      <ProgressBar value={percentCompleted} />
                    </>
                  ) : (
                    <p className="text-on-surface-variant text-sm">
                      Add this volume to your library to track reading progress.
                    </p>
                  )}
                </div>

                <div className="bg-surface-container-lowest border border-outline-variant/30 p-6">
                  <p className="font-sans uppercase tracking-widest text-[10px] text-outline mb-3">
                    Your Rating
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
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

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleAdd}
                      disabled={inLibrary}
                      className="px-6 py-2 bg-primary text-secondary-fixed-dim font-sans uppercase tracking-widest text-[10px] font-bold rounded hover:opacity-90 transition-all border-t border-surface-tint/20 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {inLibrary ? 'In My Books' : 'Add to My Books'}
                    </button>

                    <button
                      type="button"
                      onClick={handleToggleFavourite}
                      disabled={!inLibrary}
                      className="px-6 py-2 border border-outline-variant hover:bg-surface-container-high text-primary font-sans uppercase tracking-widest text-[10px] font-bold rounded transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      <span
                        className="material-symbols-outlined text-base"
                        style={{
                          fontVariationSettings: `'FILL' ${
                            isFavourite ? 1 : 0
                          }, 'wght' 400, 'GRAD' 0, 'opsz' 24`
                        }}
                      >
                        bookmark
                      </span>
                      <span>{isFavourite ? 'Favourited' : 'Mark as Favourite'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookDetailsPage;

