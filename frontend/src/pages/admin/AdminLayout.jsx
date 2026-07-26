import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/case-studies', label: 'Case Studies' },
  { to: '/admin/blogs', label: 'Blogs' },
  { to: '/admin/messages', label: 'Messages' },
];

const AdminLayout = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-paper-dim">
      <aside className="w-64 bg-ink text-paper flex flex-col shrink-0">
        <div className="px-6 py-6 border-b border-paper/10">
          <p className="font-display font-bold">Admin Panel</p>
          <p className="text-xs text-paper/50 mt-1 truncate">{admin?.email}</p>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive ? 'bg-signal text-ink font-medium' : 'text-paper/70 hover:bg-paper/5'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-4 py-6 border-t border-paper/10 space-y-1">
          <NavLink to="/" className="block px-4 py-2.5 rounded-lg text-sm text-paper/60 hover:bg-paper/5">
            ← View site
          </NavLink>
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2.5 rounded-lg text-sm text-red-400 hover:bg-paper/5"
          >
            Log out
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <div className="max-w-5xl mx-auto px-8 py-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
