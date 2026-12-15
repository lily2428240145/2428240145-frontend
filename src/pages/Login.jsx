
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.email.trim() || !form.password.trim()) {
      setError('Email dan password wajib diisi.');
      return;
    }

    try {
      setLoading(true);

      const result = await loginUser({
        email: form.email.trim(),
        password: form.password,
      });

      // Simpan JWT dan informasi pengguna
      localStorage.setItem('token', result.token);
      localStorage.setItem('user', JSON.stringify(result.data));

      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Login gagal. Periksa koneksi backend.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="main-content">
      <section className="welcome">
        <p className="eyebrow">AUTENTIKASI</p>
        <h1>Login</h1>
        <p>Masuk ke akun ImunisasiKu.</p>
      </section>

      <section className="data-section">
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Masukkan email"
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Masukkan password"
          />

          {error && <p className="form-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Memproses...' : 'Login'}
          </button>

          <p className="auth-link">
            Belum punya akun? <Link to="/register">Daftar di sini</Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;
