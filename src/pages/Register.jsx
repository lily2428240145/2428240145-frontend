
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: '',
    email: '',
    password: '',
    konfirmasiPassword: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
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
    setSuccess('');

    if (!form.nama.trim() || !form.email.trim() ||
        !form.password || !form.konfirmasiPassword) {
      setError('Semua kolom wajib diisi.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

    if (!emailValid) {
      setError('Format email tidak valid.');
      return;
    }

    if (form.password.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }

    if (form.password !== form.konfirmasiPassword) {
      setError('Konfirmasi password tidak sama.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nama: form.nama.trim(),
          email: form.email.trim(),
          password: form.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Registrasi gagal.');
      }

      setSuccess('Registrasi berhasil! Silakan login.');
      setForm({
        nama: '',
        email: '',
        password: '',
        konfirmasiPassword: '',
      });

      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="main-content">
      <section className="welcome">
        <p className="eyebrow">BUAT AKUN</p>
        <h1>Registrasi Pengguna</h1>
        <p>Daftarkan akun untuk menggunakan ImunisasiKu.</p>
      </section>

      <section className="data-section">
        <form onSubmit={handleSubmit} className="auth-form">
          <label>Nama Lengkap</label>
          <input
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Masukkan nama lengkap"
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="nama@email.com"
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Minimal 6 karakter"
          />

          <label>Konfirmasi Password</label>
          <input
            type="password"
            name="konfirmasiPassword"
            value={form.konfirmasiPassword}
            onChange={handleChange}
            placeholder="Ulangi password"
          />

          {error && <p className="form-error">{error}</p>}
          {success && <p className="form-success">{success}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Memproses...' : 'Daftar Sekarang'}
          </button>

          <p className="auth-link">
            Sudah punya akun? <Link to="/login">Login di sini</Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Register;
