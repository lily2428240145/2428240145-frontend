
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
} from 'react-router-dom';

import Dashboard from './pages/Dashboard.jsx';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import ImunisasiForm from './pages/ImunisasiForm.jsx';
import EditImunisasi from './pages/EditImunisasi.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import './App.css';

function AppContent() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    const yakin = window.confirm('Apakah kamu yakin ingin Logout?');

    if (!yakin) return;

    localStorage.removeItem('token');
    localStorage.removeItem('user');

    alert('Berhasil Logout!');
    navigate('/login');
  };

  return (
    <div className="app-container">
      <header className="header">
        <Link to="/" className="brand" style={{ textDecoration: 'none' }}>
          <div className="brand-icon">✚</div>
          <div>
            <h2>ImunisasiKu</h2>
            <p>Sistem Pencatatan Imunisasi</p>
          </div>
        </Link>

        <nav>
          <Link to="/" className="header-label">Dashboard</Link>

          {token ? (
            <>
              <Link to="/imunisasi/tambah" className="header-label">
                Tambah Imunisasi
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="logout-button"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="header-label">Login</Link>
              <Link to="/register" className="header-label">Register</Link>
            </>
          )}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route
            path="/imunisasi/tambah"
            element={<ImunisasiForm />}
          />
          <Route
            path="/imunisasi/:id/edit"
            element={<EditImunisasi />}
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer className="footer">
        © 2026 ImunisasiKu — Sistem Pencatatan Imunisasi | NPM: 2428240145
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
