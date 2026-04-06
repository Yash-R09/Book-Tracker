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
    `px-3 py-2 rounded-md text-sm font-medium ${
      location.pathname === path
        ? 'bg-primary text-white'
        : 'text-gray-200 hover:bg-blue-700 hover:text-white'
    }`;

  return (
    <nav className="bg-primary text-white shadow">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-xl font-semibold">Book Tracker</span>
            <Link to="/" className={linkClass('/')}>
              Library
            </Link>
            <Link to="/my-books" className={linkClass('/my-books')}>
              My Books
            </Link>
            <Link to="/favourites" className={linkClass('/favourites')}>
              Favourites
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <span className="hidden text-sm text-gray-100 sm:inline">
              {user?.email || user?.uid}
            </span>
            <button
              onClick={handleLogout}
              className="rounded-md bg-white px-3 py-1 text-sm font-medium text-primary hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

