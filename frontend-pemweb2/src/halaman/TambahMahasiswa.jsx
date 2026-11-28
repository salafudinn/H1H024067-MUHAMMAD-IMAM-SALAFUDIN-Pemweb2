import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { simpanMahasiswa } from '../api/layananMahasiswa'
import { normalisasiGalat } from '../api/adaptorBackend'

export default function TambahMahasiswa() {
  const [formulir, setFormulir] = useState({
    program_studi_id: 1,
    nim: '',
    nama: '',
    email: '',
    angkatan: 2025,
    ipk: 3.5,
  })
  const [galatValidasi, setGalatValidasi] = useState([])
  const [pesanGalat, setPesanGalat] = useState('')
  const [sedangMemuat, setSedangMemuat] = useState(false)
  const navigasi = useNavigate()

  function ubahNilai(e) {
    const { name, value } = e.target
    setFormulir((prev) => ({
      ...prev,
      [name]: name === 'program_studi_id' || name === 'angkatan' ? Number(value) : (name === 'ipk' ? parseFloat(value) : value),
    }))
  }

  async function tanganiKirim(e) {
    e.preventDefault()
    setPesanGalat('')
    setGalatValidasi([])
    setSedangMemuat(true)

    try {
      await simpanMahasiswa(formulir)
      alert('Data mahasiswa berhasil ditambahkan!')
      navigasi('/mahasiswa')
    } catch (galat) {
      const { pesan, galatValidasi: daftarGalat } = normalisasiGalat(galat, 'Terjadi kesalahan validasi')
      setPesanGalat(pesan)
      setGalatValidasi(daftarGalat)
    } finally {
      setSedangMemuat(false)
    }
  }

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <div style={{ marginBottom: 16 }}>
        <Link to="/mahasiswa" style={{ color: '#2563eb', textDecoration: 'none' }}>
          &larr; Kembali ke Daftar
        </Link>
      </div>

      <h1>Tambah Mahasiswa Baru</h1>

      {pesanGalat && (
        <div style={{ background: '#fee2e2', border: '1px solid #f87171', color: '#b91c1c', padding: 12, borderRadius: 6, marginBottom: 16 }}>
          <strong>{pesanGalat}</strong>
          {galatValidasi.length > 0 && (
            <ul style={{ margin: '8px 0 0 16px', padding: 0 }}>
              {galatValidasi.map((item, idx) => (
                <li key={idx}><strong>{item.field}</strong>: {item.pesan}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <form onSubmit={tanganiKirim}>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 4 }}>Program Studi ID</label>
          <input
            type="number"
            name="program_studi_id"
            value={formulir.program_studi_id}
            onChange={ubahNilai}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            required
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 4 }}>NIM</label>
          <input
            type="text"
            name="nim"
            placeholder="Contoh: H1A125001"
            value={formulir.nim}
            onChange={ubahNilai}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            required
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 4 }}>Nama Lengkap</label>
          <input
            type="text"
            name="nama"
            value={formulir.nama}
            onChange={ubahNilai}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            required
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 4 }}>Email</label>
          <input
            type="email"
            name="email"
            value={formulir.email}
            onChange={ubahNilai}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            required
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 4 }}>Angkatan</label>
          <input
            type="number"
            name="angkatan"
            value={formulir.angkatan}
            onChange={ubahNilai}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            required
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', marginBottom: 4 }}>IPK</label>
          <input
            type="number"
            step="0.01"
            min="0"
            max="4"
            name="ipk"
            value={formulir.ipk}
            onChange={ubahNilai}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            required
          />
        </div>

        <button
          type="submit"
          disabled={sedangMemuat}
          style={{ padding: '10px 20px', background: '#2563eb', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
        >
          {sedangMemuat ? 'Menyimpan...' : 'Simpan Mahasiswa'}
        </button>
      </form>
    </div>
  )
}

