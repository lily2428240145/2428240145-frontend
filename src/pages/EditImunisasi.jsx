
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  getImunisasiById,
  getPosyandu,
  updateImunisasi,
} from '../services/api';

function EditImunisasi() {
  const { id } = useParams();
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
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resultImunisasi, resultPosyandu] = await Promise.all([
          getImunisasiById(id),
          getPosyandu(),
        ]);

        const data = resultImunisasi.data;

        if (!data) {
          setError('Data imunisasi tidak ditemukan.');
          return;
        }

        setForm({
          noCatatan: data.noCatatan || '',
          namaAnak: data.namaAnak || '',
          usiaBulan: data.usiaBulan ?? '',
          jenisVaksin: data.jenisVaksin || '',
          orangTua: {
            nama: data.orangTua?.nama || '',
            telepon: data.orangTua?.telepon || '',
          },
          posyanduId:
            data.posyanduId?._id ||
            data.posyanduId ||
            '',
        });

        setPosyandu(
          Array.isArray(resultPosyandu.data)
            ? resultPosyandu.data
            : []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Gagal mengambil data imunisasi.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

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
      setSaving(true);

      const dataUpdate = {
        ...form,
        usiaBulan: Number(form.usiaBulan),
      };

      await updateImunisasi(id, dataUpdate, token);

      alert('Data imunisasi berhasil diperbarui!');
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Gagal memperbarui data imunisasi.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="main-content">
        <div className="message">Memuat data imunisasi...</div>
      </main>
    );
  }

  return (
    <main className="main-content">
      <section className="welcome">
        <p className="eyebrow">UBAH DATA</p>
        <h1>Edit Data Imunisasi</h1>
        <p>Perbarui informasi imunisasi anak.</p>
      </section>

      <section className="data-section">
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Nomor Catatan</label>
          <input
            name="noCatatan"
            value={form.noCatatan}
            onChange={handleChange}
            placeholder="Nomor catatan"
          />

          <label>Nama Anak</label>
          <input
            name="namaAnak"
            value={form.namaAnak}
            onChange={handleChange}
            placeholder="Nama anak"
          />

          <label>Usia Anak (Bulan)</label>
          <input
            type="number"
            min="0"
            step="1"
            name="usiaBulan"
            value={form.usiaBulan}
            onChange={handleChange}
            placeholder="Usia anak"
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
            placeholder="Nama orang tua"
          />

          <label>Nomor Telepon</label>
          <input
            type="tel"
            name="teleponOrangTua"
            value={form.orangTua.telepon}
            onChange={handleChange}
            placeholder="Nomor telepon"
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

          {error && <p className="form-error">{error}</p>}

          <button type="submit" disabled={saving}>
            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>

          <p className="auth-link">
            <Link to="/">Kembali ke Dashboard</Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default EditImunisasi;
