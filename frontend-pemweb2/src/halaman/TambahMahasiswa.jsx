import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { simpanMahasiswa } from '../api/layananMahasiswa'
import { getAdaptorBackend, normalisasiGalat } from '../api/adaptorBackend'
import PemilihBackend from '../komponen/PemilihBackend'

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
  const adaptor = getAdaptorBackend()

  function ubahNilai(e) {
    const { name, value } = e.target
    setFormulir((prev) => ({
      ...prev,
      [name]: name === 'program_studi_id' || name === 'angkatan'
        ? Number(value)
        : name === 'ipk' ? parseFloat(value) : value,
    }))
  }

  async function tanganiKirim(e) {
    e.preventDefault()
    setPesanGalat('')
    setGalatValidasi([])
    setSedangMemuat(true)

    try {
      await simpanMahasiswa(formulir)
      navigasi('/mahasiswa')
    } catch (galat) {
      const { pesan, galatValidasi: daftarGalat } = normalisasiGalat(galat, 'Validasi gagal')
      setPesanGalat(pesan)
      setGalatValidasi(daftarGalat)
    } finally {
      setSedangMemuat(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="navbar">
        <div className="navbar-inner">
          <div className="brand">
            <span className="brand-icon">M</span>
            <span>Sistem Akademik</span>
            <span className="badge">
              <span className="badge-dot" />
              {adaptor.labelPendek}
            </span>
          </div>
          <div className="nav-actions">
            <PemilihBackend />
            <Link to="/mahasiswa" className="btn btn-outline">Kembali</Link>
          </div>
        </div>
      </header>

      <main className="container-sm">
        <div className="card">
          <div className="card-header">
            <div>
              <h1 className="page-title">Tambah Mahasiswa</h1>
              <p className="page-subtitle">Isi data di bawah</p>
            </div>
          </div>

          <div className="card-body">
            {pesanGalat && (
              <div className="alert-error">
                <strong>{pesanGalat}</strong>
                {galatValidasi.length > 0 && (
                  <ul>
                    {galatValidasi.map((item, idx) => (
                      <li key={idx}><strong>{item.field}</strong>: {item.pesan}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <form onSubmit={tanganiKirim}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Program Studi ID</label>
                  <input
                    type="number"
                    name="program_studi_id"
                    className="input"
                    value={formulir.program_studi_id}
                    onChange={ubahNilai}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Angkatan</label>
                  <input
                    type="number"
                    name="angkatan"
                    className="input"
                    value={formulir.angkatan}
                    onChange={ubahNilai}
                    required
                  />
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">NIM</label>
                  <input
                    type="text"
                    name="nim"
                    className="input"
                    placeholder="H1A125001"
                    value={formulir.nim}
                    onChange={ubahNilai}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">IPK</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="4"
                    name="ipk"
                    className="input"
                    value={formulir.ipk}
                    onChange={ubahNilai}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Nama Lengkap</label>
                <input
                  type="text"
                  name="nama"
                  className="input"
                  placeholder="Nama mahasiswa"
                  value={formulir.nama}
                  onChange={ubahNilai}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: 20 }}>
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="mhs@mail.ac.id"
                  value={formulir.email}
                  onChange={ubahNilai}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <Link to="/mahasiswa" className="btn btn-outline">Batal</Link>
                <button type="submit" disabled={sedangMemuat} className="btn btn-primary">
                  {sedangMemuat ? 'Menyimpan...' : 'Simpan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <footer className="footer">
        Pemrograman Web II — Teknik Komputer UNSOED
      </footer>
    </div>
  )
}
