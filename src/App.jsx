
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
} from 'react-router-dom';

import Dashboard from './pages/Dashboard.jsx';
import Register from './pages/Register.jsx';
import ImunisasiForm from './pages/ImunisasiForm.jsx';

import './App.css';

function App() {
  return (
    <BrowserRouter>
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
            <Link to="/" className="header-label">
              Dashboard
            </Link>

            <Link to="/imunisasi/tambah" className="header-label">
              Tambah Imunisasi
            </Link>

            <Link to="/register" className="header-label">
              Register
            </Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/imunisasi/tambah"
            element={<ImunisasiForm />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <footer className="footer">
          © 2026 ImunisasiKu — Sistem Pencatatan Imunisasi
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
