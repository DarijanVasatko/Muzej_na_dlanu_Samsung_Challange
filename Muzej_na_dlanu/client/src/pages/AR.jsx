import { useState, useRef, useEffect } from 'react'
import { useMode } from '../context/ModeContext'

export default function AR() {
  const { mode } = useMode()
  const accessible = mode === 'accessible'
  const [cameraActive, setCameraActive] = useState(false)
  const [permission, setPermission] = useState(null)
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState(null)
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setPermission('granted')
      setCameraActive(true)
    } catch (err) {
      setPermission('denied')
    }
  }

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
    }
    setCameraActive(false)
    setResult(null)
  }

  function simulateScan() {
    setScanning(true)
    setResult(null)
    setTimeout(() => {
      setScanning(false)
      setResult({
        title: accessible ? 'Našao sam nešto!' : 'Pronađeni eksponat',
        name: accessible ? 'Stara rimska posuda' : 'Rimska amfora — 2. st. n.e.',
        description: accessible ? 'Ovo je stara posuda koju su koristili Rimljani za čuvanje ulja i vina.' : 'Amfora za transport maslinovog ulja, pronađena na lokalitetu Aquae Balissae. Datira iz 2. stoljeća nove ere.',
        emoji: '🏺',
        color: '#FAEEDA',
        accent: '#EF9F27',
      })
    }, 2500)
  }

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  return (
    <div style={{ padding: '1.5rem', minHeight: '100vh', background: '#f5f5f5' }}>
      <h1 style={{ fontSize: accessible ? 28 : 22, fontWeight: 700, color: '#333', marginBottom: '0.25rem' }}>
        {accessible ? '📷 Skeniraj predmet' : 'AR skeniranje'}
      </h1>
      <p style={{ fontSize: accessible ? 16 : 13, color: '#888', marginBottom: '1.5rem' }}>
        {accessible ? 'Uperi kameru u predmet u muzeju!' : 'Uperi kameru prema eksponatu za više informacija'}
      </p>

      {!cameraActive ? (
        <div>
          <div style={{
            background: '#fff', borderRadius: 16, padding: '2.5rem 1.5rem',
            textAlign: 'center', marginBottom: '1.5rem', border: '2px dashed #ddd'
          }}>
            <div style={{ fontSize: accessible ? 72 : 56, marginBottom: '1rem' }}>📷</div>
            <p style={{ fontSize: accessible ? 18 : 15, fontWeight: 600, color: '#333', marginBottom: 8 }}>
              {accessible ? 'Kamera nije uključena' : 'Kamera nije aktivna'}
            </p>
            <p style={{ fontSize: accessible ? 15 : 13, color: '#888', marginBottom: 0 }}>
              {accessible
                ? 'Pritisni gumb da uključiš kameru'
                : 'Aktiviraj kameru za skeniranje eksponata'}
            </p>
          </div>

          {permission === 'denied' && (
            <div style={{
              background: '#FCEBEB', border: '2px solid #F09595',
              borderRadius: 12, padding: '1rem', marginBottom: '1rem', textAlign: 'center'
            }}>
              <p style={{ fontSize: accessible ? 16 : 13, color: '#A32D2D', margin: 0 }}>
                {accessible
                  ? '❌ Nemaš dopuštenje za kameru. Provjeri postavke.'
                  : 'Pristup kameri odbijen. Provjeri postavke preglednika.'}
              </p>
            </div>
          )}

          <button onClick={startCamera} style={{
            width: '100%', padding: accessible ? '1.1rem' : '0.9rem',
            background: '#D4537E', border: 'none', borderRadius: 12,
            fontSize: accessible ? 18 : 15, fontWeight: 700,
            color: '#fff', cursor: 'pointer'
          }}>
            📷 {accessible ? 'Uključi kameru' : 'Aktiviraj kameru'}
          </button>
        </div>
      ) : (
        <div>
          <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: '1rem', position: 'relative', background: '#000' }}>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{ width: '100%', height: 300, objectFit: 'cover', display: 'block' }}
            />

            {scanning && (
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                background: 'rgba(0,0,0,0.5)'
              }}>
                <div style={{
                  width: 160, height: 160, border: '3px solid #EF9F27',
                  borderRadius: 12, marginBottom: '1rem',
                  animation: 'pulse 1s infinite'
                }} />
                <p style={{ color: '#fff', fontSize: accessible ? 18 : 14, fontWeight: 600 }}>
                  {accessible ? 'Tražim...' : 'Skeniranje...'}
                </p>
              </div>
            )}

            <div style={{
              position: 'absolute', top: 12, right: 12,
              width: 36, height: 36, background: 'rgba(0,0,0,0.5)',
              borderRadius: '50%', display: 'flex', alignItems: 'center',
              justifyContent: 'center', cursor: 'pointer', fontSize: 16
            }} onClick={stopCamera}>
              ✕
            </div>
          </div>

          {result ? (
            <div style={{
              background: result.color, border: `2px solid ${result.accent}`,
              borderRadius: 16, padding: '1.25rem', marginBottom: '1rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <span style={{ fontSize: 36 }}>{result.emoji}</span>
                <div>
                  <p style={{ fontSize: 11, color: result.accent, fontWeight: 700, margin: '0 0 2px', textTransform: 'uppercase' }}>
                    {result.title}
                  </p>
                  <p style={{ fontSize: accessible ? 18 : 15, fontWeight: 700, color: '#333', margin: 0 }}>
                    {result.name}
                  </p>
                </div>
              </div>
              <p style={{ fontSize: accessible ? 16 : 13, color: '#555', margin: 0, lineHeight: 1.6 }}>
                {result.description}
              </p>
            </div>
          ) : (
            !scanning && (
              <div style={{
                background: '#fff', borderRadius: 12, padding: '1rem',
                textAlign: 'center', marginBottom: '1rem', border: '2px solid #eee'
              }}>
                <p style={{ fontSize: accessible ? 16 : 13, color: '#888', margin: 0 }}>
                  {accessible ? 'Uperi kameru u predmet i pritisni gumb!' : 'Uperi kameru prema eksponatu i pritisni Skeniraj'}
                </p>
              </div>
            )
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button onClick={simulateScan} disabled={scanning} style={{
              padding: accessible ? '1rem' : '0.85rem',
              background: scanning ? '#ddd' : '#EF9F27',
              border: 'none', borderRadius: 12,
              fontSize: accessible ? 17 : 14, fontWeight: 700,
              color: '#fff', cursor: scanning ? 'not-allowed' : 'pointer'
            }}>
              {scanning ? '⏳ Čekaj...' : '🔍 Skeniraj'}
            </button>

            <button onClick={stopCamera} style={{
              padding: accessible ? '1rem' : '0.85rem',
              background: '#f0f0f0', border: 'none', borderRadius: 12,
              fontSize: accessible ? 17 : 14, fontWeight: 700,
              color: '#555', cursor: 'pointer'
            }}>
              ✕ Zatvori
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  )
}