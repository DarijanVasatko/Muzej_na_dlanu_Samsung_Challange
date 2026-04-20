import { useNavigate } from 'react-router-dom'
import { useMode } from '../context/ModeContext'

export default function Home() {
  const { setMode } = useMode()
  const navigate = useNavigate()

  function selectMode(selected) {
    setMode(selected)
    navigate('/exhibits')
  }

  return (
    <div style={{ padding: '1.5rem', minHeight: '100vh', background: '#f5f5f5' }}>

      <div style={{ background: '#7F77DD', borderRadius: 16, padding: '2rem 1.5rem 1.5rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, background: '#AFA9EC', borderRadius: '50%', opacity: 0.4 }} />
        <div style={{ position: 'absolute', bottom: -20, left: -20, width: 80, height: 80, background: '#534AB7', borderRadius: '50%', opacity: 0.4 }} />
        <p style={{ fontSize: 12, color: '#CECBF6', margin: '0 0 4px', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500 }}>Zavičajni muzej</p>
        <h1 style={{ fontSize: 26, fontWeight: 600, color: '#fff', margin: '0 0 4px' }}>Muzej na Dlanu</h1>
        <p style={{ fontSize: 13, color: '#CECBF6', margin: 0 }}>Grad Daruvar</p>
      </div>

      <p style={{ fontSize: 14, color: '#888', marginBottom: '1rem', textAlign: 'center' }}>Odaberi način korištenja</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: '1.5rem' }}>

        <button onClick={() => selectMode('standard')} style={{ background: '#fff', border: '2px solid #7F77DD', borderRadius: 16, padding: '1.25rem 1rem', cursor: 'pointer', textAlign: 'center' }}>
          <div style={{ width: 48, height: 48, background: '#EEEDFE', borderRadius: '50%', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="3" fill="#7F77DD"/><path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#7F77DD" strokeWidth="2" strokeLinecap="round"/></svg>
          </div>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#333', margin: '0 0 4px' }}>Standardni</p>
          <p style={{ fontSize: 11, color: '#888', margin: 0 }}>Puni vodič</p>
        </button>

        <button onClick={() => selectMode('accessible')} style={{ background: '#FAEEDA', border: '2px solid #EF9F27', borderRadius: 16, padding: '1.25rem 1rem', cursor: 'pointer', textAlign: 'center' }}>
          <div style={{ width: 48, height: 48, background: '#fff', borderRadius: '50%', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3a9 9 0 1 0 0 18A9 9 0 0 0 12 3z" stroke="#EF9F27" strokeWidth="2"/><path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="#EF9F27" strokeWidth="2" strokeLinecap="round"/><circle cx="9" cy="10" r="1.2" fill="#EF9F27"/><circle cx="15" cy="10" r="1.2" fill="#EF9F27"/></svg>
          </div>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#633806', margin: '0 0 4px' }}>Pristupačni</p>
          <p style={{ fontSize: 11, color: '#854F0B', margin: 0 }}>Lako razumljivo</p>
        </button>

      </div>

      <div style={{ background: '#fff', borderRadius: 16, padding: '1rem 1.25rem' }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: '#888', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Brzi pristup</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {[
            { label: 'Izložbe', bg: '#E1F5EE', color: '#1D9E75', path: '/exhibits' },
            { label: 'Karta', bg: '#FAECE7', color: '#D85A30', path: '/map' },
            { label: 'Audio', bg: '#E6F1FB', color: '#378ADD', path: '/audio' },
            { label: 'AR', bg: '#FBEAF0', color: '#D4537E', path: '/ar' },
          ].map(item => (
            <button key={item.label} onClick={() => navigate(item.path)} style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'center', padding: '8px 4px' }}>
              <div style={{ width: 40, height: 40, background: item.bg, borderRadius: 10, margin: '0 auto 6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 18, color: item.color }}>●</span>
              </div>
              <p style={{ fontSize: 10, color: '#888', margin: 0 }}>{item.label}</p>
            </button>
          ))}
        </div>
      </div>

      <p style={{ fontSize: 11, color: '#aaa', textAlign: 'center', marginTop: '1rem' }}>Radi i bez interneta</p>
    </div>
  )
}