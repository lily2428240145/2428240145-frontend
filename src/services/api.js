
const API_URL = import.meta.env.VITE_API_URL;

// Mengambil seluruh data imunisasi
export async function getImunisasi() {
  try {
    const response = await fetch(`${API_URL}/imunisasi`);

    if (!response.ok) {
      throw new Error('Gagal mengambil data imunisasi');
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Mengambil daftar Posyandu
export async function getPosyandu() {
  try {
    const response = await fetch(`${API_URL}/posyandu`);

    if (!response.ok) {
      throw new Error('Gagal mengambil data Posyandu');
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Menambahkan data imunisasi
export async function createImunisasi(data, token) {
  try {
    const response = await fetch(`${API_URL}/imunisasi`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Gagal menambahkan data imunisasi');
    }

    return result;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}
