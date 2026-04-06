import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!user) return null;

  const linkClass = (path) =>
    `hover:text-amber-200 transition-colors duration-300 ${
      location.pathname === path
        ? 'text-amber-400 border-b-2 border-amber-400'
        : 'text-stone-400'
    }`;

  return (
    <header className="bg-stone-900 dark:bg-black text-amber-200 font-headline tracking-tight text-amber-100 flex justify-between items-center w-full px-6 py-4 max-w-full mx-auto border-b-2 border-amber-900/30 shadow-[0_4px_20px_rgba(46,9,0,0.4)] sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <span className="material-symbols-outlined text-amber-400 text-3xl">menu_book</span>
        <h1 className="text-2xl font-serif italic text-amber-400 dark:text-amber-600">
          The Collector&apos;s Archive
        </h1>
      </div>

      <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest">
        <Link to="/" className={linkClass('/')}>
          Discover
        </Link>
        <Link to="/my-books" className={linkClass('/my-books')}>
          My Library
        </Link>
        <Link to="/favourites" className={linkClass('/favourites')}>
          Favorites
        </Link>
      </nav>

      <div className="flex items-center gap-4">
        <span className="hidden lg:inline font-label text-[10px] uppercase tracking-widest text-stone-400">
          {user?.email || user?.uid}
        </span>
        <button
          type="button"
          onClick={handleLogout}
          className="bg-transparent border border-primary/40 text-amber-200 py-2 px-4 rounded-sm font-label uppercase tracking-widest text-xs hover:bg-stone-800/50 transition-all duration-300"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;

