import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Topbar({ user, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();

  const linkClass = (path) =>
    `px-4 py-2 rounded ${
      location.pathname === path
        ? 'bg-blue-600 text-white'
        : 'text-blue-600 hover:bg-blue-100'
    }`;

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <h1 className="text-xl font-bold text-gray-800">📘 Knowledge Base</h1>
          <Link to="/dashboard" className={linkClass('/dashboard')}>
            Dashboard
          </Link>
          <Link to="/articles" className={linkClass('/articles')}>
            Articles
          </Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className={linkClass('/admin')}>
              Admin
            </Link>
          )}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">👤 {user.username} ({user.role})</span>
          <button
            onClick={handleLogout}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}