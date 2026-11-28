import axios from 'axios'
import { getAdaptorBackend } from './adaptorBackend'

const klien = axios.create({
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

klien.interceptors.request.use((konfigurasi) => {
  konfigurasi.baseURL = getAdaptorBackend().baseURL
  const token = sessionStorage.getItem('token')
  if (token) {
    konfigurasi.headers.Authorization = `Bearer ${token}`
  }
  return konfigurasi
})

klien.interceptors.response.use(
  (respons) => respons,
  (galat) => {
    // Hanya redirect ke /login jika 401 terjadi di luar rute login itu sendiri
    if (galat.response && galat.response.status === 401 && !galat.config?.url?.includes('/login')) {
      sessionStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(galat)
  }
)

export default klien
