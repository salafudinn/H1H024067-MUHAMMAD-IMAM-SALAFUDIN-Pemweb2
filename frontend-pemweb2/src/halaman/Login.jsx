import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/layananAuth'
import { adaptorBackend, normalisasiGalat } from '../api/adaptorBackend'

export default function Login() {
  const [email, setEmail] = useState('admin@example.com')
  const [kataSandi, setKataSandi] = useState('admin12345')
  const [pesanGalat, setPesanGalat] = useState('')
  const [sedangMemuat, setSedangMemuat] = useState(false)
  const navigasi = useNavigate()

  async function tanganiKirim(peristiwa) {
    peristiwa.preventDefault()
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
    <div style={{ maxWidth: 360, margin: '80px auto', fontFamily: 'sans-serif' }}>
      <h1>Masuk</h1>
      {pesanGalat && (
        <p style={{ color: 'crimson', background: '#fee2e2', padding: '8px 12px', borderRadius: 4, fontSize: 14 }}>
          {pesanGalat}
        </p>
      )}
      <form onSubmit={tanganiKirim}>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="email" style={{ display: 'block', marginBottom: 4 }}>Email</label>
          <input
            id="email"
            type="email"
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            value={email}
            onChange={(peristiwa) => setEmail(peristiwa.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="kata-sandi" style={{ display: 'block', marginBottom: 4 }}>Kata Sandi</label>
          <input
            id="kata-sandi"
            type="password"
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            value={kataSandi}
            onChange={(peristiwa) => setKataSandi(peristiwa.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={sedangMemuat} style={{ padding: '8px 16px', cursor: 'pointer', background: '#2563eb', color: 'white', border: 'none', borderRadius: 4 }}>
          {sedangMemuat ? 'Memproses...' : 'Masuk'}
        </button>
      </form>
    </div>
  )
}
