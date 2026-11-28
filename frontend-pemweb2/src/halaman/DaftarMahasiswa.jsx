import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ambilDaftarMahasiswa, hapusMahasiswa } from '../api/layananMahasiswa'
import { logout } from '../api/layananAuth'
import { adaptorBackend, normalisasiGalat } from '../api/adaptorBackend'

export default function DaftarMahasiswa() {
  const [daftar, setDaftar] = useState([])
  const [meta, setMeta] = useState(null)
  const [halaman, setHalaman] = useState(1)
  const [cari, setCari] = useState('')
  const [sedangMemuat, setSedangMemuat] = useState(false)
  const [pesanGalat, setPesanGalat] = useState('')
  const navigasi = useNavigate()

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
        const { pesan } = normalisasiGalat(galat, 'Gagal memuat data mahasiswa')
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
    const yakin = window.confirm(`Apakah Anda yakin ingin menghapus mahasiswa ${nama}?`)
    if (!yakin) return

    try {
      await hapusMahasiswa(id)
      alert('Data mahasiswa berhasil dihapus')
      muatData()
    } catch (galat) {
      const { pesan } = normalisasiGalat(galat, 'Akses ditolak')
      alert('Gagal menghapus data: ' + pesan)
    }
  }

  async function tanganiLogout() {
    try {
      await logout()
    } catch {
      // Abaikan galat logout
    } finally {
      sessionStorage.removeItem('token')
      navigasi('/login')
    }
  }

  const halamanSekarang = meta?.halamanSekarang || 1
  const totalHalaman = meta?.totalHalaman || 1

  return (
    <div style={{ maxWidth: 900, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ marginBottom: 4 }}>Daftar Mahasiswa</h1>
          <small style={{ color: '#6b7280' }}>Backend aktif: {adaptorBackend.nama}</small>
        </div>
        <div>
          <Link to="/mahasiswa/tambah" style={{ marginRight: 12, padding: '8px 12px', background: '#2563eb', color: 'white', textDecoration: 'none', borderRadius: 4 }}>
            + Tambah Mahasiswa
          </Link>
          <button onClick={tanganiLogout} style={{ padding: '8px 12px', background: '#ef4444', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
            Keluar
          </button>
        </div>
      </div>

      <input
        type="search"
        placeholder="Cari nama atau NIM"
        value={cari}
        onChange={(peristiwa) => {
          setHalaman(1)
          setCari(peristiwa.target.value)
        }}
        style={{ width: '100%', padding: 8, marginTop: 12, boxSizing: 'border-box' }}
      />

      {sedangMemuat && <p>Memuat data...</p>}
      {pesanGalat && <p style={{ color: 'crimson' }}>{pesanGalat}</p>}
      {!sedangMemuat && daftar.length === 0 && <p>Data tidak ditemukan</p>}

      <table border="1" cellPadding="8" style={{ width: '100%', marginTop: 16, borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f3f4f6' }}>
            <th>NIM</th>
            <th>Nama</th>
            <th>Angkatan</th>
            <th>IPK</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {daftar.map((mhs) => (
            <tr key={mhs.id}>
              <td>{mhs.nim}</td>
              <td>{mhs.nama}</td>
              <td>{mhs.angkatan}</td>
              <td>{mhs.ipk}</td>
              <td style={{ textAlign: 'center' }}>
                <button
                  onClick={() => tanganiHapus(mhs.id, mhs.nama)}
                  style={{ background: '#dc2626', color: 'white', border: 'none', padding: '4px 8px', borderRadius: 4, cursor: 'pointer' }}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {meta && (
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <button
            onClick={() => setHalaman(halamanSekarang - 1)}
            disabled={halamanSekarang <= 1}
            style={{ padding: '6px 12px', cursor: halamanSekarang <= 1 ? 'not-allowed' : 'pointer' }}
          >
            Sebelumnya
          </button>
          <span style={{ margin: '0 16px' }}>
            Halaman {halamanSekarang} dari {totalHalaman}
          </span>
          <button
            onClick={() => setHalaman(halamanSekarang + 1)}
            disabled={halamanSekarang >= totalHalaman}
            style={{ padding: '6px 12px', cursor: halamanSekarang >= totalHalaman ? 'not-allowed' : 'pointer' }}
          >
            Berikutnya
          </button>
        </div>
      )}
    </div>
  )
}

