const PILIHAN_BACKEND = {
  laravel: {
    nama: 'Laravel',
    baseURL: import.meta.env.VITE_API_LARAVEL,
    formatPayloadLogin: (email, kataSandi) => ({
      email,
      password: kataSandi,
    }),
    formatParameterDaftar: ({ halaman, cari, perHalaman }) => ({
      page: halaman,
      cari,
      per_halaman: perHalaman,
    }),
    normalisasiMeta: (meta) => {
      if (!meta) return null
      return {
        halamanSekarang: meta.current_page ?? 1,
        totalHalaman: meta.last_page ?? 1,
        perHalaman: meta.per_page ?? 10,
        total: meta.total ?? 0,
      }
    },
  },
  fiber: {
    nama: 'Fiber',
    baseURL: import.meta.env.VITE_API_FIBER,
    formatPayloadLogin: (email, kataSandi) => ({
      email,
      kata_sandi: kataSandi,
    }),
    formatParameterDaftar: ({ halaman, cari, perHalaman }) => ({
      halaman,
      cari,
      per_halaman: perHalaman,
    }),
    normalisasiMeta: (meta) => {
      if (!meta) return null
      return {
        halamanSekarang: meta.halaman ?? 1,
        totalHalaman: meta.total_halaman ?? 1,
        perHalaman: meta.per_halaman ?? 10,
        total: meta.total ?? 0,
      }
    },
  },
}

export const BACKEND_AKTIF = (import.meta.env.VITE_BACKEND || 'laravel').toLowerCase()
export const adaptorBackend = PILIHAN_BACKEND[BACKEND_AKTIF] || PILIHAN_BACKEND.laravel

/**
 * Menyeragamkan format galat dari Laravel dan Fiber ke satu bentuk konsisten.
 */
export function normalisasiGalat(galat, pesanBawaan = 'Terjadi kesalahan pada server') {
  if (!galat?.response?.data) {
    return {
      pesan: 'Tidak dapat menghubungi server. Pastikan server backend sedang aktif!',
      galatValidasi: [],
    }
  }

  const data = galat.response.data
  const pesan = data.pesan || data.message || pesanBawaan
  let galatValidasi = []

  if (Array.isArray(data.galat)) {
    galatValidasi = data.galat
  } else if (data.errors && typeof data.errors === 'object') {
    galatValidasi = Object.entries(data.errors).map(([field, msgs]) => ({
      field,
      pesan: Array.isArray(msgs) ? msgs.join(', ') : String(msgs),
    }))
  }

  return { pesan, galatValidasi }
}

