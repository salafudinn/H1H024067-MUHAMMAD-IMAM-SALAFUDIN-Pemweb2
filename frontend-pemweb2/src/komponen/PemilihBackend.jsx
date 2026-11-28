import { useNavigate } from 'react-router-dom'
import { PILIHAN_BACKEND, getBackendAktif, setBackendAktif } from '../api/adaptorBackend'

export default function PemilihBackend({ onChange }) {
  const navigasi = useNavigate()
  const aktif = getBackendAktif()

  function tanganiUbah(e) {
    const kunciBaru = e.target.value
    setBackendAktif(kunciBaru)
    if (onChange) {
      onChange(kunciBaru)
    } else {
      navigasi('/login')
    }
  }

  return (
    <div className="backend-switcher">
      <label htmlFor="pilih-backend" className="backend-label">Backend:</label>
      <select
        id="pilih-backend"
        className="select-backend"
        value={aktif}
        onChange={tanganiUbah}
      >
        {Object.values(PILIHAN_BACKEND).map((item) => (
          <option key={item.kunci} value={item.kunci}>
            {item.nama}
          </option>
        ))}
      </select>
    </div>
  )
}

