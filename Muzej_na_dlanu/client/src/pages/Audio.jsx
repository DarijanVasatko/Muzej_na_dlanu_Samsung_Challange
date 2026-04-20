import { useState, useRef } from 'react'
import { useMode } from '../context/ModeContext'

const audioGuides = [
  {
    id: 1,
    title: 'Dobrodošlica u muzej',
    accessibleTitle: 'Pozdrav!',
    duration: '2:30',
    description: 'Uvodni vodič kroz Zavičajni muzej grada Daruvara.',
    accessibleDescription: 'Hej! Dobro došao u muzej!',
    emoji: '👋',
    color: '#EEEDFE',
    accent: '#7F77DD',
  },
  {
    id: 2,
    title: 'Rimsko nasljeđe',
    accessibleTitle: 'Rimljani u Daruvaru',
    duration: '4:15',
    description: 'Saznajte više o rimskom gradu Aquae Balissae i termalnim izvorima.',
    accessibleDescription: 'Priča o starim Rimljanima koji su živjeli ovdje.',
    emoji: '🏛️',
    color: '#FAECE7',
    accent: '#D85A30',
  },
  {
    id: 3,
    title: 'Češka tradicija',
    accessibleTitle: 'Česi u gradu',
    duration: '3:45',
    description: 'Povijest češke zajednice u Daruvaru i njihov doprinos kulturi.',
    accessibleDescription: 'Priča o Česima koji žive u Daruvaru.',
    emoji: '🇨🇿',
    color: '#E1F5EE',
    accent: '#1D9E75',
  },
  {
    id: 4,
    title: 'Dvorac Janković',
    accessibleTitle: 'Priča o dvorcu',
    duration: '3:00',
    description: 'Povijest baroknog dvorca i obitelji Janković.',
    accessibleDescription: 'Priča o starom dvorcu u gradu.',
    emoji: '🏰',
    color: '#E6F1FB',
    accent: '#378ADD',
  },
  {
    id: 5,
    title: 'Tradicijski obrti',
    accessibleTitle: 'Stari zanati',
    duration: '3:20',
    description: 'Lončarstvo, tkanje i kovačtvo kroz povijest Daruvara.',
    accessibleDescription: 'Kako su stari ljudi pravili stvari rukama.',
    emoji: '🏺',
    color: '#FAEEDA',
    accent: '#EF9F27',
  },
]

export default function Audio() {
  const { mode } = useMode()
  const accessible = mode === 'accessible'
  const [playing, setPlaying] = useState(null)
  const [progress, setProgress] = useState({})

  function togglePlay(id) {
    setPlaying(prev => prev === id ? null : id)
  }

  return (
    <div style={{ padding: '1.5rem', minHeight: '100vh', background: '#f5f5f5' }}>
      <h1 style={{ fontSize: accessible ? 28 : 22, fontWeight: 700, color: '#333', marginBottom: '0.25rem' }}>
        {accessible ? '🎧 Slušaj priče' : 'Audio vodič'}
      </h1>
      <p style={{ fontSize: accessible ? 16 : 13, color: '#888', marginBottom: '1.5rem' }}>
        {accessible ? 'Pritisni i slušaj!' : 'Zavičajni muzej grada Daruvara'}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {audioGuides.map(guide => {
          const isPlaying = playing === guide.id

          return (
            <div key={guide.id} style={{
              background: '#fff',
              border: `2px solid ${isPlaying ? guide.accent : guide.color}`,
              borderRadius: 16,
              padding: '1rem 1.25rem',
              transition: 'border-color 0.2s'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>

                <div style={{
                  width: accessible ? 56 : 48,
                  height: accessible ? 56 : 48,
                  background: guide.color,
                  borderRadius: 12,
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: accessible ? 28 : 24
                }}>
                  {guide.emoji}
                </div>

                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: accessible ? 17 : 14, fontWeight: 700, color: '#333', margin: '0 0 2px' }}>
                    {accessible ? guide.accessibleTitle : guide.title}
                  </p>
                  <p style={{ fontSize: accessible ? 13 : 11, color: '#888', margin: 0 }}>
                    {guide.duration} min
                  </p>
                </div>

                <button
                  onClick={() => togglePlay(guide.id)}
                  style={{
                    width: accessible ? 52 : 44,
                    height: accessible ? 52 : 44,
                    background: isPlaying ? guide.accent : guide.color,
                    border: 'none',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: accessible ? 22 : 18,
                    transition: 'background 0.2s'
                  }}
                >
                  {isPlaying ? '⏸' : '▶️'}
                </button>
              </div>

              {isPlaying && (
                <div style={{ marginTop: '1rem' }}>
                  <p style={{ fontSize: accessible ? 14 : 12, color: '#555', marginBottom: 8 }}>
                    {accessible ? guide.accessibleDescription : guide.description}
                  </p>
                  <div style={{ background: '#f0f0f0', borderRadius: 99, height: 6, overflow: 'hidden' }}>
                    <div style={{
                      width: '35%',
                      height: '100%',
                      background: guide.accent,
                      borderRadius: 99
                    }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                    <span style={{ fontSize: 11, color: '#aaa' }}>0:52</span>
                    <span style={{ fontSize: 11, color: '#aaa' }}>{guide.duration}</span>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}