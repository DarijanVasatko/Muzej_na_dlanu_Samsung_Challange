import { useMode } from '../context/ModeContext'

export default function MapPage() {
  const { mode } = useMode()
  const accessible = mode === 'accessible'

  const address = 'Trg kralja Tomislava 4, 43500 Daruvar'
  const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=Zavičajni+muzej+grada+Daruvara'

  return (
    <div style={{ padding: '1.5rem', minHeight: '100vh', background: '#f5f5f5' }}>
      <h1 style={{ fontSize: accessible ? 28 : 22, fontWeight: 700, color: '#333', marginBottom: '0.25rem' }}>
        {accessible ? '📍 Gdje je muzej?' : 'Karta'}
      </h1>
      <p style={{ fontSize: accessible ? 16 : 13, color: '#888', marginBottom: '1.5rem' }}>
        {accessible ? 'Ovdje možeš pronaći muzej' : 'Zavičajni muzej grada Daruvara'}
      </p>

      {/* Map iframe */}
      <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: '1rem', border: '2px solid #eee' }}>
        <iframe
          title="Muzej na karti"
          width="100%"
          height={accessible ? 320 : 280}
          style={{ border: 'none', display: 'block' }}
          src="https://www.google.com/maps/embed/v1/place?key=AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFMBWY&q=Zavičajni+muzej+grada+Daruvara,Daruvar"
          allowFullScreen
        />
      </div>

      {/* Address card */}
      <div style={{ background: '#fff', borderRadius: 16, padding: '1.25rem', marginBottom: '1rem', border: '2px solid #EEEDFE' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ width: 40, height: 40, background: '#FAECE7', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 20 }}>
            📍
          </div>
          <div>
            <p style={{ fontSize: accessible ? 16 : 13, fontWeight: 700, color: '#333', margin: '0 0 4px' }}>Adresa</p>
            <p style={{ fontSize: accessible ? 15 : 13, color: '#555', margin: 0 }}>{address}</p>
          </div>
        </div>
      </div>

      {/* Working hours */}
      <div style={{ background: '#fff', borderRadius: 16, padding: '1.25rem', marginBottom: '1.5rem', border: '2px solid #E1F5EE' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ width: 40, height: 40, background: '#E1F5EE', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 20 }}>
            🕐
          </div>
          <div>
            <p style={{ fontSize: accessible ? 16 : 13, fontWeight: 700, color: '#333', margin: '0 0 8px' }}>
              {accessible ? 'Kada je muzej otvoren?' : 'Radno vrijeme'}
            </p>
            {[
              { day: accessible ? 'Ponedjeljak - Petak' : 'Pon - Pet', hours: '09:00 - 17:00' },
              { day: accessible ? 'Subota' : 'Sub', hours: '09:00 - 13:00' },
              { day: accessible ? 'Nedjelja' : 'Ned', hours: 'Zatvoreno' },
            ].map(item => (
              <div key={item.day} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: accessible ? 15 : 13, color: '#555' }}>{item.day}</span>
                <span style={{ fontSize: accessible ? 15 : 13, color: item.hours === 'Zatvoreno' ? '#E24B4A' : '#1D9E75', fontWeight: 600 }}>{item.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Open in Maps button */}
      <button
        onClick={() => window.open(googleMapsUrl, '_blank')}
        style={{
          width: '100%', padding: accessible ? '1.1rem' : '0.9rem',
          background: '#7F77DD', border: 'none', borderRadius: 12,
          fontSize: accessible ? 18 : 15, fontWeight: 700,
          color: '#fff', cursor: 'pointer'
        }}
      >
        🗺️ Otvori u Google Maps
      </button>
    </div>
  )
}