import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const LibraryContext = createContext(null);

export const useLibrary = () => useContext(LibraryContext);

export const LibraryProvider = ({ children }) => {
  const { user, token, loading: authLoading } = useAuth();
  const [books, setBooks] = useState([]);
  const [myBooks, setMyBooks] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBooks = async () => {
    const res = await api.get('/books');
    setBooks(res.data);
  };

  const fetchMyLibrary = async () => {
    if (authLoading || !token) {
      if (!token) {
        setMyBooks([]);
        setFavourites([]);
      }
      return;
    }
    const res = await api.get('/library');
    setMyBooks(res.data.items || []);
    setFavourites(res.data.favourites || []);
  };

  const addToLibrary = async (bookId) => {
    await api.post(`/library/add/${bookId}`);
    await fetchMyLibrary();
  };

  const updateProgress = async (bookId, payload) => {
    await api.patch(`/library/progress/${bookId}`, payload);
    await fetchMyLibrary();
  };

  const updateStatus = async (bookId, status) => {
    await api.patch(`/library/status/${bookId}`, { status });
    await fetchMyLibrary();
  };

  const rateBook = async (bookId, rating) => {
    await api.patch(`/library/rate/${bookId}`, { rating });
    await fetchMyLibrary();
  };

  const toggleFavourite = async (bookId) => {
    const res = await api.patch(`/library/favourite/${bookId}`);
    setFavourites(res.data.favourites || []);
    await fetchMyLibrary();
  };

  const updateDue = async (bookId, payload) => {
    await api.patch(`/library/due/${bookId}`, payload);
    await fetchMyLibrary();
  };

  const removeFromLibrary = async (bookId) => {
    await api.delete(`/library/remove/${bookId}`);
    await fetchMyLibrary();
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        await fetchBooks();
        if (!authLoading && user && token) {
          await fetchMyLibrary();
        }
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [user, token, authLoading]);

  const value = {
    books,
    myBooks,
    favourites,
    loading,
    fetchBooks,
    fetchMyLibrary,
    addToLibrary,
    updateProgress,
    updateStatus,
    rateBook,
    toggleFavourite,
    updateDue,
    removeFromLibrary
  };

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
};

