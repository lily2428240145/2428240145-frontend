
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Mengambil seluruh data imunisasi
export async function getImunisasi() {
  const response = await api.get('/imunisasi');
  return response.data;
}

// Mengambil detail satu data imunisasi
export async function getImunisasiById(id) {
  const response = await api.get(`/imunisasi/${id}`);
  return response.data;
}

// Mengambil daftar Posyandu
export async function getPosyandu() {
  const response = await api.get('/posyandu');
  return response.data;
}

// Menambahkan data imunisasi
export async function createImunisasi(data, token) {
  const response = await api.post('/imunisasi', data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}

// Memperbarui data imunisasi
export async function updateImunisasi(id, data, token) {
  const response = await api.put(`/imunisasi/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}

// Menghapus data imunisasi
export async function deleteImunisasi(id, token) {
  const response = await api.delete(`/imunisasi/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}

// Login pengguna
export async function loginUser(data) {
  const response = await api.post('/auth/login', data);
  return response.data;
}

export default api;
