import { useState } from 'react'
import { useMode } from '../context/ModeContext'

const exhibits = [
  {
    id: 1,
    title: 'Rimsko razdoblje',
    accessibleTitle: 'Stari Rimljani',
    description: 'Daruvar je bio rimski grad Aquae Balissae, poznat po ljekovitim termalnim izvorima koje su Rimljani obilato koristili.',
    accessibleDescription: 'Davno su tu živjeli Rimljani. Voljeli su toplice u Daruvaru.',
    emoji: '🏛️',
    color: '#EEEDFE',
    accent: '#7F77DD',
  },
  {
    id: 2,
    title: 'Češka zajednica',
    accessibleTitle: 'Česi u Daruvaru',
    description: 'Daruvar je dom najbrojnije češke manjine u Hrvatskoj. Njihova kultura, jezik i tradicija obogaćuju grad već stoljećima.',
    accessibleDescription: 'U Daruvaru žive Česi. Imaju svoju glazbu, ples i hranu.',
    emoji: '🇨🇿',
    color: '#E1F5EE',
    accent: '#1D9E75',
  },
  {
    id: 3,
    title: 'Termalne kupelji',
    accessibleTitle: 'Tople kupke',
    description: 'Toplice Daruvar poznate su još od antičkih vremena. Termalna voda bogata mineralima privlači posjetitelje iz cijele Europe.',
    accessibleDescription: 'U Daruvaru ima topla voda iz zemlje. Ljudi dolaze da se kupaju i odmore.',
    emoji: '♨️',
    color: '#FAECE7',
    accent: '#D85A30',
  },
  {
    id: 4,
    title: 'Dvorac Janković',
    accessibleTitle: 'Stari dvorac',
    description: 'Barokni dvorac obitelji Janković iz 18. stoljeća simbol je gospodarske i kulturne moći Daruvara kroz povijest.',
    accessibleDescription: 'U Daruvaru postoji stari dvorac. Izgradili su ga bogati ljudi davno.',
    emoji: '🏰',
    color: '#E6F1FB',
    accent: '#378ADD',
  },
  {
    id: 5,
    title: 'Tradicijski obrti',
    accessibleTitle: 'Stari zanati',
    description: 'Lončarstvo, tkanje i kovačtvo bili su temelj gospodarskog života Daruvara. Mnogi predmeti čuvaju se u stalnom postavu muzeja.',
    accessibleDescription: 'Stari ljudi su rukama pravili lonce, tkanine i metalne stvari.',
    emoji: '🏺',
    color: '#FAEEDA',
    accent: '#EF9F27',
  },
]

export default function Exhibits() {
  const { mode } = useMode()
  const accessible = mode === 'accessible'
  const [selected, setSelected] = useState(null)

  if (selected) {
    const ex = selected
    return (
      <div style={{ padding: '1.5rem', minHeight: '100vh', background: '#f5f5f5' }}>
        <button onClick={() => setSelected(null)} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 8,
          color: '#7F77DD', fontSize: accessible ? 18 : 14,
          fontWeight: 600, marginBottom: '1.5rem'
        }}>
          ← Natrag
        </button>

        <div style={{ background: ex.color, borderRadius: 16, padding: '2rem', textAlign: 'center', marginBottom: '1.5rem' }}>
          <span style={{ fontSize: accessible ? 80 : 64 }}>{ex.emoji}</span>
        </div>

        <h2 style={{ fontSize: accessible ? 28 : 22, fontWeight: 700, color: '#333', marginBottom: '0.75rem' }}>
          {accessible ? ex.accessibleTitle : ex.title}
        </h2>
        <p style={{ fontSize: accessible ? 18 : 15, color: '#555', lineHeight: 1.7 }}>
          {accessible ? ex.accessibleDescription : ex.description}
        </p>

        {accessible && (
          <button style={{
            marginTop: '2rem', width: '100%', padding: '1rem',
            background: '#EF9F27', border: 'none', borderRadius: 12,
            fontSize: 18, fontWeight: 700, color: '#fff', cursor: 'pointer'
          }}>
            🔊 Čitaj naglas
          </button>
        )}
      </div>
    )
  }

  return (
    <div style={{ padding: '1.5rem', minHeight: '100vh', background: '#f5f5f5' }}>
      <h1 style={{ fontSize: accessible ? 28 : 22, fontWeight: 700, color: '#333', marginBottom: '0.25rem' }}>
        {accessible ? '🏛️ Što ima u muzeju?' : 'Izložbe'}
      </h1>
      <p style={{ fontSize: accessible ? 16 : 13, color: '#888', marginBottom: '1.5rem' }}>
        Zavičajni muzej grada Daruvara
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {exhibits.map(ex => (
          <button key={ex.id} onClick={() => setSelected(ex)} style={{
            background: '#fff', border: `2px solid ${ex.color}`,
            borderRadius: 16, padding: '1rem 1.25rem',
            display: 'flex', alignItems: 'center', gap: 16,
            cursor: 'pointer', textAlign: 'left'
          }}>
            <div style={{
              width: accessible ? 64 : 52, height: accessible ? 64 : 52,
              background: ex.color, borderRadius: 12, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: accessible ? 32 : 26
            }}>
              {ex.emoji}
            </div>
            <div>
              <p style={{ fontSize: accessible ? 18 : 15, fontWeight: 700, color: '#333', margin: '0 0 4px' }}>
                {accessible ? ex.accessibleTitle : ex.title}
              </p>
              <p style={{ fontSize: accessible ? 14 : 12, color: '#888', margin: 0 }}>
                {accessible ? ex.accessibleDescription.slice(0, 50) + '...' : ex.description.slice(0, 60) + '...'}
              </p>
            </div>
            <span style={{ marginLeft: 'auto', color: ex.accent, fontSize: 20 }}>›</span>
          </button>
        ))}
      </div>
    </div>
  )
}