import klien from './klien'
import { getAdaptorBackend } from './adaptorBackend'

export async function ambilDaftarMahasiswa({ halaman = 1, cari = '', perHalaman = 10 } = {}) {
  const adaptor = getAdaptorBackend()
  const params = adaptor.formatParameterDaftar({ halaman, cari, perHalaman })
  const respons = await klien.get('/mahasiswa', { params })
  return {
    ...respons.data,
    meta: adaptor.normalisasiMeta(respons.data?.meta),
  }
}

export async function ambilDetailMahasiswa(id) {
  const respons = await klien.get(`/mahasiswa/${id}`)
  return respons.data
}

export async function simpanMahasiswa(data) {
  const respons = await klien.post('/mahasiswa', data)
  return respons.data
}

export async function hapusMahasiswa(id) {
  const respons = await klien.delete(`/mahasiswa/${id}`)
  return respons.data
}
