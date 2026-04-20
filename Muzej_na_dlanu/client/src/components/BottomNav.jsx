import { useNavigate, useLocation } from 'react-router-dom'

const tabs = [
  { label: 'Izložbe', path: '/exhibits', icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke={active ? '#7F77DD' : '#aaa'} strokeWidth="2"/>
      <path d="M3 9h18M9 21V9" stroke={active ? '#7F77DD' : '#aaa'} strokeWidth="2"/>
    </svg>
  )},
  { label: 'Karta', path: '/map', icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke={active ? '#D85A30' : '#aaa'} strokeWidth="2"/>
      <circle cx="12" cy="9" r="2.5" stroke={active ? '#D85A30' : '#aaa'} strokeWidth="2"/>
    </svg>
  )},
  { label: 'Audio', path: '/audio', icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8" stroke={active ? '#378ADD' : '#aaa'} strokeWidth="2"/>
      <path d="M10 8l6 4-6 4V8z" fill={active ? '#378ADD' : '#aaa'}/>
    </svg>
  )},
  { label: 'AR', path: '/ar', icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" stroke={active ? '#D4537E' : '#aaa'} strokeWidth="2"/>
      <circle cx="12" cy="13" r="4" stroke={active ? '#D4537E' : '#aaa'} strokeWidth="2"/>
    </svg>
  )},
]

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()

  if (location.pathname === '/') return null

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 430, background: '#fff',
      borderTop: '1px solid #eee', display: 'flex',
      justifyContent: 'space-around', padding: '8px 0 12px', zIndex: 100
    }}>
      {tabs.map(tab => {
        const active = location.pathname === tab.path
        return (
          <button key={tab.path} onClick={() => navigate(tab.path)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4
          }}>
            {tab.icon(active)}
            <span style={{ fontSize: 10, color: active ? '#333' : '#aaa', fontWeight: active ? 600 : 400 }}>
              {tab.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}