
import { useEffect, useState } from 'react';
import { getImunisasi } from '../services/api';

function Dashboard() {
  const [imunisasi, setImunisasi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getImunisasi();
        setImunisasi(Array.isArray(result.data) ? result.data : []);
      } catch (err) {
        setError('Data imunisasi gagal dimuat. Periksa koneksi backend.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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
        </div>

        {loading ? (
          <div className="message">Memuat data imunisasi...</div>
        ) : error ? (
          <div className="message error">{error}</div>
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
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="empty-data">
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
