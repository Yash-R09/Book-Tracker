import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const { register, user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (user) navigate('/home', { replace: true });
  }, [user, authLoading, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await register(email, password);
      navigate('/home', { replace: true });
    } catch (err) {
      setError(err.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen flex items-center justify-center p-6 selection:bg-secondary-container selection:text-on-secondary-container paper-texture">
      <div className="fixed inset-0 z-0 opacity-15 pointer-events-none">
        <img
          className="w-full h-full object-cover grayscale brightness-90 contrast-125"
          alt="atmospheric shot of a dark moody library with dusty rays of sunlight hitting antique books and old wooden shelves"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGhpalIm11zbbpNPK58n3r5C-cDVYZ3fz9mYERUr1kVjvpEgVk8FdllAOhJh4v1WSwaRzlhJsMJsf-58MROgHGeu3cjiZ6yHObpILM-rbGjeajDfE2x5j83f-JsQWSh5lGyioH7Ma2eEfMrXGTYlO7XOqOLURD5mA89bWs73YIS16IC3ZCCejP5DE141TpHezghCWMPjfkIbr6cuSR8FxoupXDbRbE-2JgmI4H7-m163q8vkJyTWL48Ae1DaBiF2LdM_zUGZIgkU4"
        />
      </div>

      <main className="relative z-10 w-full max-w-lg">
        <div className="bg-surface-container-low p-8 md:p-12 rounded-lg shadow-[0_12px_40px_rgba(46,9,0,0.2)] border border-outline-variant/30 relative overflow-hidden ring-1 ring-primary/5">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <span className="material-symbols-outlined text-6xl">menu_book</span>
          </div>

          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mb-6 shadow-inner border border-primary/20">
              <span className="material-symbols-outlined text-secondary-fixed text-4xl">
                menu_book
              </span>
            </div>
            <h1 className="font-headline text-4xl font-extrabold tracking-tight text-primary text-center italic">
              The Collector&apos;s Archive
            </h1>
            <p className="font-label text-xs uppercase tracking-[0.2em] text-outline mt-2">
              Est. MDCCCXCIV
            </p>
          </div>

          {error && <p className="mb-6 text-sm text-error">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div className="group">
                <label
                  className="block font-label text-xs uppercase tracking-widest text-outline mb-2 ml-1"
                  htmlFor="email"
                >
                  Curator Email
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">
                    alternate_email
                  </span>
                  <input
                    className="w-full bg-surface-container-lowest border-b border-outline-variant py-3 pl-11 pr-4 focus:outline-none focus:border-secondary transition-all duration-300 placeholder:italic placeholder:text-outline-variant/60 text-primary font-body"
                    id="email"
                    name="email"
                    placeholder="archivist@library.org"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="group">
                <label
                  className="block font-label text-xs uppercase tracking-widest text-outline mb-2 ml-1"
                  htmlFor="password"
                >
                  Private Cipher
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">
                    lock
                  </span>
                  <input
                    className="w-full bg-surface-container-lowest border-b border-outline-variant py-3 pl-11 pr-4 focus:outline-none focus:border-secondary transition-all duration-300 placeholder:italic placeholder:text-outline-variant/60 text-primary font-body"
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    autoComplete="new-password"
                  />
                </div>
              </div>

              <div className="group">
                <label
                  className="block font-label text-xs uppercase tracking-widest text-outline mb-2 ml-1"
                  htmlFor="confirmPassword"
                >
                  Confirm Cipher
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">
                    lock
                  </span>
                  <input
                    className="w-full bg-surface-container-lowest border-b border-outline-variant py-3 pl-11 pr-4 focus:outline-none focus:border-secondary transition-all duration-300 placeholder:italic placeholder:text-outline-variant/60 text-primary font-body"
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="••••••••"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                    autoComplete="new-password"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                className="w-full bg-primary-container text-secondary-fixed-dim font-headline text-xl py-4 rounded-lg shadow-lg hover:shadow-2xl hover:bg-primary transition-all duration-500 flex items-center justify-center gap-3 border-t border-surface-tint/20 disabled:opacity-60 disabled:cursor-not-allowed"
                type="submit"
                disabled={loading}
              >
                <span>{loading ? 'Joining...' : 'Join the Archive'}</span>
                <span className="material-symbols-outlined text-xl">how_to_reg</span>
              </button>
            </div>
          </form>

          <div className="ornamental-divider-login"></div>

          <div className="text-center">
            <p className="font-body text-on-surface-variant text-sm">
              Already a Member?
              <Link
                className="font-headline italic text-secondary font-semibold hover:underline underline-offset-4 ml-1 transition-all"
                to="/login"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;

