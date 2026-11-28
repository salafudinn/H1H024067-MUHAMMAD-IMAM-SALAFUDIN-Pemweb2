import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/layananAuth'
import { getAdaptorBackend, normalisasiGalat } from '../api/adaptorBackend'
import PemilihBackend from '../komponen/PemilihBackend'

export default function Login() {
  const [email, setEmail] = useState('admin@example.com')
  const [kataSandi, setKataSandi] = useState('admin12345')
  const [pesanGalat, setPesanGalat] = useState('')
  const [sedangMemuat, setSedangMemuat] = useState(false)
  const [, setVersiBackend] = useState(0)
  const navigasi = useNavigate()

  const adaptor = getAdaptorBackend()

  async function tanganiKirim(e) {
    e.preventDefault()
    setPesanGalat('')
    setSedangMemuat(true)

    try {
      const hasil = await login(email, kataSandi)
      const token = hasil.data?.token || hasil.token
      sessionStorage.setItem('token', token)
      navigasi('/mahasiswa')
    } catch (galat) {
      const { pesan } = normalisasiGalat(galat, 'Email atau kata sandi tidak sesuai')
      setPesanGalat(pesan)
    } finally {
      setSedangMemuat(false)
    }
  }

  return (
    <div className="auth-wrapper">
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
          <PemilihBackend
            onChange={() => {
              setPesanGalat('')
              setVersiBackend((v) => v + 1)
            }}
          />
        </div>
      </header>

      <div className="auth-center">
        <div className="auth-card">
          <div className="auth-heading">
            <h1>Masuk</h1>
            <p className="target-info">
              Backend: <strong>{adaptor.nama}</strong>
            </p>
          </div>

          {pesanGalat && <div className="alert-error">{pesanGalat}</div>}

          <form onSubmit={tanganiKirim} autoComplete="off">
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                id="email"
                type="email"
                className="input"
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: 20 }}>
              <label htmlFor="kata-sandi" className="form-label">Kata Sandi</label>
              <input
                id="kata-sandi"
                type="text"
                className="input input-sandi"
                placeholder="••••••••"
                autoComplete="off"
                value={kataSandi}
                onChange={(e) => setKataSandi(e.target.value)}
                required
              />
            </div>

            <button type="submit" disabled={sedangMemuat} className="btn btn-primary btn-full">
              {sedangMemuat ? 'Memproses...' : 'Masuk'}
            </button>
          </form>
        </div>
      </div>

      <footer className="footer">
        Pemrograman Web II — Teknik Komputer UNSOED
      </footer>
    </div>
  )
}
