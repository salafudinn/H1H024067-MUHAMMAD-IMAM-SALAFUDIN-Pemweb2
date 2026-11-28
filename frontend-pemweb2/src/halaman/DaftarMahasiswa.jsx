import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ambilDaftarMahasiswa, hapusMahasiswa } from '../api/layananMahasiswa'
import { logout } from '../api/layananAuth'
import { getAdaptorBackend, normalisasiGalat } from '../api/adaptorBackend'
import PemilihBackend from '../komponen/PemilihBackend'

export default function DaftarMahasiswa() {
  const [daftar, setDaftar] = useState([])
  const [meta, setMeta] = useState(null)
  const [halaman, setHalaman] = useState(1)
  const [cari, setCari] = useState('')
  const [sedangMemuat, setSedangMemuat] = useState(false)
  const [pesanGalat, setPesanGalat] = useState('')
  const navigasi = useNavigate()
  const adaptor = getAdaptorBackend()

  const muatData = useCallback(async (signalBatal) => {
    setSedangMemuat(true)
    setPesanGalat('')
    try {
      const hasil = await ambilDaftarMahasiswa({
        halaman,
        cari,
        perHalaman: 10,
      })
      if (!signalBatal?.dibatalkan) {
        setDaftar(hasil.data || [])
        setMeta(hasil.meta || null)
      }
    } catch (galat) {
      if (!signalBatal?.dibatalkan) {
        const { pesan } = normalisasiGalat(galat, 'Gagal memuat data')
        setPesanGalat(pesan)
      }
    } finally {
      if (!signalBatal?.dibatalkan) {
        setSedangMemuat(false)
      }
    }
  }, [halaman, cari])

  useEffect(() => {
    const signalBatal = { dibatalkan: false }
    const penunda = setTimeout(() => {
      muatData(signalBatal)
    }, 400)

    return () => {
      signalBatal.dibatalkan = true
      clearTimeout(penunda)
    }
  }, [muatData])

  async function tanganiHapus(id, nama) {
    if (!window.confirm(`Hapus ${nama}?`)) return

    try {
      await hapusMahasiswa(id)
      muatData()
    } catch (galat) {
      const { pesan } = normalisasiGalat(galat, 'Gagal menghapus')
      alert(pesan)
    }
  }

  async function tanganiLogout() {
    try { await logout() } catch { /* ok */ }
    sessionStorage.removeItem('token')
    navigasi('/login')
  }

  const halamanSekarang = meta?.halamanSekarang || 1
  const totalHalaman = meta?.totalHalaman || 1
  const totalData = meta?.total || daftar.length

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
            <Link to="/mahasiswa/tambah" className="btn btn-primary">Tambah</Link>
            <button onClick={tanganiLogout} className="btn btn-outline">Keluar</button>
          </div>
        </div>
      </header>

      <main className="container">
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-label">Total</div>
            <div className="stat-value accent">{totalData}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Backend</div>
            <div className="stat-value" style={{ fontSize: 15 }}>{adaptor.nama}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Halaman</div>
            <div className="stat-value">{halamanSekarang}/{totalHalaman}</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h1 className="page-title">Daftar Mahasiswa</h1>
              <p className="page-subtitle">via {adaptor.labelPendek}</p>
            </div>
            <input
              type="search"
              className="input search-input"
              placeholder="Cari nama atau NIM..."
              value={cari}
              onChange={(e) => {
                setHalaman(1)
                setCari(e.target.value)
              }}
            />
          </div>

          {pesanGalat && (
            <div style={{ padding: '12px 20px 0' }}>
              <div className="alert-error" style={{ marginBottom: 0 }}>{pesanGalat}</div>
            </div>
          )}

          {sedangMemuat ? (
            <div className="state-box">
              <span className="spinner" />
              <div style={{ marginTop: 10 }}>Memuat...</div>
            </div>
          ) : daftar.length === 0 ? (
            <div className="state-box">Tidak ada data.</div>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>NIM</th>
                    <th>Nama</th>
                    <th>Angkatan</th>
                    <th>IPK</th>
                    <th style={{ textAlign: 'right' }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {daftar.map((mhs) => (
                    <tr key={mhs.id}>
                      <td><span className="nim-code">{mhs.nim}</span></td>
                      <td>{mhs.nama}</td>
                      <td><span className="angkatan-tag">{mhs.angkatan}</span></td>
                      <td><span className="badge-ipk">{Number(mhs.ipk).toFixed(2)}</span></td>
                      <td style={{ textAlign: 'right' }}>
                        <button
                          onClick={() => tanganiHapus(mhs.id, mhs.nama)}
                          className="btn btn-danger-soft"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {meta && (
            <div className="pagination">
              <span>
                Hal. <strong>{halamanSekarang}</strong>/<strong>{totalHalaman}</strong>
                {' '}&middot; {totalData} data
              </span>
              <div className="pagination-controls">
                <button
                  onClick={() => setHalaman(halamanSekarang - 1)}
                  disabled={halamanSekarang <= 1}
                  className="btn btn-outline"
                  style={{ padding: '4px 10px', fontSize: 12 }}
                >
                  Prev
                </button>
                <button
                  onClick={() => setHalaman(halamanSekarang + 1)}
                  disabled={halamanSekarang >= totalHalaman}
                  className="btn btn-outline"
                  style={{ padding: '4px 10px', fontSize: 12 }}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        Pemrograman Web II — Teknik Komputer UNSOED
      </footer>
    </div>
  )
}
