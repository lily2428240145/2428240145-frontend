
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getPosyandu, createImunisasi } from '../services/api';

function ImunisasiForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    noCatatan: '',
    namaAnak: '',
    usiaBulan: '',
    jenisVaksin: '',
    orangTua: {
      nama: '',
      telepon: '',
    },
    posyanduId: '',
  });

  const [posyandu, setPosyandu] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPosyandu = async () => {
      try {
        const result = await getPosyandu();
        setPosyandu(Array.isArray(result.data) ? result.data : []);
      } catch (err) {
        setError('Gagal memuat daftar Posyandu.');
      }
    };

    fetchPosyandu();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'namaOrangTua' || name === 'teleponOrangTua') {
      const field = name === 'namaOrangTua' ? 'nama' : 'telepon';

      setForm((prev) => ({
        ...prev,
        orangTua: {
          ...prev.orangTua,
          [field]: value,
        },
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (
      !form.noCatatan.trim() ||
      !form.namaAnak.trim() ||
      form.usiaBulan === '' ||
      !form.jenisVaksin ||
      !form.orangTua.nama.trim() ||
      !form.orangTua.telepon.trim() ||
      !form.posyanduId
    ) {
      setError('Semua kolom wajib diisi.');
      return;
    }

    if (
      !Number.isInteger(Number(form.usiaBulan)) ||
      Number(form.usiaBulan) < 0
    ) {
      setError('Usia harus berupa angka bulat dan tidak boleh negatif.');
      return;
    }

    if (!/^[0-9]{10,15}$/.test(form.orangTua.telepon)) {
      setError('Nomor telepon harus terdiri dari 10–15 digit angka.');
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    try {
      setLoading(true);

      const dataImunisasi = {
        ...form,
        usiaBulan: Number(form.usiaBulan),
      };

      await createImunisasi(dataImunisasi, token);

      setSuccess('Data imunisasi berhasil disimpan!');

      setForm({
        noCatatan: '',
        namaAnak: '',
        usiaBulan: '',
        jenisVaksin: '',
        orangTua: {
          nama: '',
          telepon: '',
        },
        posyanduId: '',
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Gagal menyimpan data imunisasi. Silakan coba lagi.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="main-content">
      <section className="welcome">
        <p className="eyebrow">PENCATATAN DATA</p>
        <h1>Tambah Data Imunisasi</h1>
        <p>Masukkan informasi imunisasi anak dengan lengkap.</p>
      </section>

      <section className="data-section">
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Nomor Catatan</label>
          <input
            name="noCatatan"
            value={form.noCatatan}
            onChange={handleChange}
            placeholder="Contoh: IMN-001"
          />

          <label>Nama Anak</label>
          <input
            name="namaAnak"
            value={form.namaAnak}
            onChange={handleChange}
            placeholder="Masukkan nama anak"
          />

          <label>Usia Anak (Bulan)</label>
          <input
            type="number"
            min="0"
            step="1"
            name="usiaBulan"
            value={form.usiaBulan}
            onChange={handleChange}
            placeholder="Contoh: 12"
          />

          <label>Jenis Vaksin</label>
          <select
            name="jenisVaksin"
            value={form.jenisVaksin}
            onChange={handleChange}
          >
            <option value="">Pilih jenis vaksin</option>
            <option value="BCG">BCG</option>
            <option value="Polio">Polio</option>
            <option value="DPT">DPT</option>
            <option value="Campak">Campak</option>
            <option value="Hepatitis B">Hepatitis B</option>
            <option value="Pentavalen">Pentavalen</option>
          </select>

          <h3>Informasi Orang Tua</h3>

          <label>Nama Orang Tua</label>
          <input
            name="namaOrangTua"
            value={form.orangTua.nama}
            onChange={handleChange}
            placeholder="Masukkan nama orang tua"
          />

          <label>Nomor Telepon</label>
          <input
            type="tel"
            name="teleponOrangTua"
            value={form.orangTua.telepon}
            onChange={handleChange}
            placeholder="Contoh: 081234567890"
          />

          <label>Posyandu</label>
          <select
            name="posyanduId"
            value={form.posyanduId}
            onChange={handleChange}
          >
            <option value="">Pilih Posyandu</option>
            {posyandu.map((item) => (
              <option key={item._id} value={item._id}>
                {item.kode} - {item.nama}
              </option>
            ))}
          </select>

          {posyandu.length === 0 && (
            <p className="form-error">
              Belum ada data Posyandu yang tersedia.
            </p>
          )}

          {error && <p className="form-error">{error}</p>}
          {success && <p className="form-success">{success}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Menyimpan...' : 'Simpan Data Imunisasi'}
          </button>

          <p className="auth-link">
            <Link to="/">Kembali ke Dashboard</Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default ImunisasiForm;
