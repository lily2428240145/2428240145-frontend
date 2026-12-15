
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getImunisasi, deleteImunisasi } from '../services/api';

function Dashboard() {
  const [imunisasi, setImunisasi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState('');

  const token = localStorage.getItem('token');

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    user = null;
  }

  const isAdmin = user?.role === 'admin';

  const fetchData = async () => {
    try {
      setError('');
      const result = await getImunisasi();
      setImunisasi(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError('Data imunisasi gagal dimuat. Periksa koneksi backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    const yakin = window.confirm(
      'Apakah kamu yakin ingin menghapus data imunisasi ini?'
    );

    if (!yakin) return;

    try {
      setDeleting(id);
      setError('');

      await deleteImunisasi(id, token);

      setImunisasi((prev) =>
        prev.filter((item) => item._id !== id)
      );

      alert('Data imunisasi berhasil dihapus!');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Gagal menghapus data imunisasi.'
      );
    } finally {
      setDeleting('');
    }
  };

  return (
    <main className="main-content">
      <section className="welcome">
        <p className="eyebrow">DASHBOARD</p>
        <h1>Data Imunisasi</h1>
        <p>Kelola dan pantau pencatatan imunisasi dengan mudah.</p>
      </section>

      <section className="summary-card">
        <div className="summary-icon">💉</div>
        <div>
          <p>Total Data Imunisasi</p>
          <h2>{imunisasi.length}</h2>
        </div>
      </section>

      <section className="data-section">
        <div className="section-heading">
          <div>
            <h2>Daftar Imunisasi</h2>
            <p>Data pencatatan imunisasi anak</p>
          </div>

          <Link to="/imunisasi/tambah" className="action-button">
            + Tambah Data
          </Link>
        </div>

        {error && <div className="message error">{error}</div>}

        {loading ? (
          <div className="message">Memuat data imunisasi...</div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>No. Catatan</th>
                  <th>Nama Anak</th>
                  <th>Usia (Bulan)</th>
                  <th>Jenis Vaksin</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {imunisasi.length > 0 ? (
                  imunisasi.map((item, index) => (
                    <tr key={item._id || index}>
                      <td>{index + 1}</td>
                      <td>{item.noCatatan || '-'}</td>
                      <td>{item.namaAnak || '-'}</td>
                      <td>{item.usiaBulan ?? '-'}</td>
                      <td>{item.jenisVaksin || '-'}</td>
                      <td>
                        <div className="table-actions">
                          <Link
                            to={`/imunisasi/${item._id}/edit`}
                            className="action-button"
                          >
                            Edit
                          </Link>

                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => handleDelete(item._id)}
                              disabled={deleting === item._id}
                              className="delete-button"
                            >
                              {deleting === item._id
                                ? 'Menghapus...'
                                : 'Hapus'}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="empty-data">
                      <span className="empty-icon">📋</span>
                      <strong>Belum ada data imunisasi</strong>
                      <p>Data imunisasi yang tersimpan akan muncul di sini.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default Dashboard;
