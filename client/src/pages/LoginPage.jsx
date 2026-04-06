import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to login');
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
                    autoComplete="current-password"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between py-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-secondary focus:ring-offset-surface"
                  type="checkbox"
                />
                <span className="text-sm font-label text-on-surface-variant group-hover:text-primary transition-colors">
                  Remember Entry
                </span>
              </label>
              <a
                className="text-sm font-headline italic text-secondary hover:text-primary transition-colors"
                href="#"
              >
                Lost your key?
              </a>
            </div>

            <div className="pt-4">
              <button
                className="w-full bg-primary-container text-secondary-fixed-dim font-headline text-xl py-4 rounded-lg shadow-lg hover:shadow-2xl hover:bg-primary transition-all duration-500 flex items-center justify-center gap-3 border-t border-surface-tint/20 disabled:opacity-60 disabled:cursor-not-allowed"
                type="submit"
                disabled={loading}
              >
                <span>{loading ? 'Signing In...' : 'Sign In'}</span>
                <span className="material-symbols-outlined text-xl">login</span>
              </button>
            </div>
          </form>

          <div className="ornamental-divider-login"></div>

          <div className="text-center">
            <p className="font-body text-on-surface-variant text-sm">
              New to the Archive?
              <Link
                className="font-headline italic text-secondary font-semibold hover:underline underline-offset-4 ml-1 transition-all"
                to="/register"
              >
                Request Access
              </Link>
            </p>
          </div>

          <div className="absolute bottom-0 left-0 w-12 h-12 opacity-10 pointer-events-none transform -rotate-90">
            <img
              className="w-full h-full object-contain grayscale"
              alt="a vintage gold foil corner flourish ornament on dark background"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjFTYsaKWUkhpzPe7K15WaY492RtzCQHpIgjuUJl0FvLkurTvHng_GS5lVo6D1ao0aTVZ36SvjqNQtPbkoQFGPYWKIWDF4mG84NNSQYywiBtJhs2UbuAU1qCCNAvupobm3XHkBPyvhrJE4FQh-UlecsHCMmbDi9WoNY_lmXGjsR8nISwP_meNorunYOczg2-zHT2vG1znX8M_9xmJX3-n7W4tIdMSg4kLcusOVLAPeg3wAx_gCcpESoHoTwJwgWeXHZSyldQdoKrw"
            />
          </div>
          <div className="absolute top-0 left-0 w-12 h-12 opacity-10 pointer-events-none">
            <img
              className="w-full h-full object-contain grayscale"
              alt="a vintage gold foil corner flourish ornament on dark background"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSYmvDlnJN54yo3AA5F6VoFqqgVtEmQVZq2xllL7xIov1a65DSVHQUlaA-k9kFGJJ4rN9QH6FJQniiRTdzGUG6chyQlg8cxizc-VVk3-bbIfsVYxWmkGPAPwerRdae3rx-dBSBuWegDARYRU11V35IqmRswQtJiZuB3jmu8tuntUSpFEwQpMiZfmmSc-rKGHxKqkQfc_zynVrW5HhrxgYksF0ctmIg99gQvppULta7Uw3M4AUTMjsZIuQkI8oB8nwZfbnJXN6uH_w"
            />
          </div>
        </div>

        <footer className="mt-12 text-center space-y-4">
          <p className="font-headline italic text-on-surface-variant text-sm">
            &quot;A library is the delivery room for the birth of ideas.&quot;
          </p>
          <div className="flex justify-center gap-6 text-xs font-label uppercase tracking-widest text-outline">
            <a className="hover:text-primary transition-colors" href="#">
              Archive Rules
            </a>
            <span className="text-outline-variant">/</span>
            <a className="hover:text-primary transition-colors" href="#">
              Librarian Desk
            </a>
            <span className="text-outline-variant">/</span>
            <a className="hover:text-primary transition-colors" href="#">
              Privacy Folio
            </a>
          </div>
          <p className="text-[10px] text-outline-variant uppercase tracking-widest mt-8">
            © MDCCCXCIV The Private Collector’s Archive
          </p>
        </footer>
      </main>

      <div className="fixed bottom-8 right-8 hidden md:block">
        <div className="bg-tertiary-container w-12 h-16 rounded-b-lg flex items-start justify-center pt-2 shadow-lg border-x border-b border-tertiary/20 group hover:h-20 transition-all duration-300">
          <span className="material-symbols-outlined text-tertiary-fixed text-2xl group-hover:translate-y-2 transition-transform">
            bookmark
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

