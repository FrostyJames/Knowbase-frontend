import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Articles from './pages/Articles';
import AdminPanel from './pages/AdminPanel';
import Topbar from './components/Topbar';

function App() {
  const [user, setUser] = useState(null);

  // ✅ Load user from localStorage on first render
  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    const storedRole = localStorage.getItem("role");
    if (storedUsername && storedRole) {
      setUser({ username: storedUsername, role: storedRole });
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear(); // ✅ Clear saved login
    setUser(null);
  };

  return (
    <Router>
      {!user ? (
        <Routes>
          <Route path="*" element={<Login onLogin={setUser} />} />
        </Routes>
      ) : (
        <>
          <Topbar user={user} onLogout={handleLogout} />
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard user={user} />} />
            <Route path="/articles" element={<Articles user={user} />} />
            {user.role === 'admin' && (
              <Route path="/admin" element={<AdminPanel user={user} />} />
            )}
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </>
      )}
    </Router>
  );
}

export default App;