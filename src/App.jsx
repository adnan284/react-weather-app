/* eslint-disable react-hooks/exhaustive-deps */
import { useDispatch, useSelector } from 'react-redux'
import { fetchWeather } from './store/action/weatherAction'
import { useEffect } from 'react'
import Search from './components/Search'
import CurrentWeather from './components/CurrentWeather'
import ForecastDetails from './components/ForecastDetails'
import { getWeatherTheme, isNightTime } from './utils/weatherUtils'

function App() {
  const dispatch = useDispatch()
  const city     = useSelector(s => s.weatherReducer.city)
  const current  = useSelector(s => s.weatherReducer.current)

  useEffect(() => {
    dispatch(fetchWeather(city))
  }, [])

  // Derive theme for page-level glow
  const night = isNightTime(current)
  const theme = current ? getWeatherTheme(current.weather?.[0]?.id, night) : 'wx-clear'

  return (
    <div
      className="wx-page-bg"
      style={{ minHeight: '100svh', display: 'flex', flexDirection: 'column' }}
    >
      {/* ── Ambient background glow (changes with weather) ── */}
      <div
        className={theme}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          zIndex: 0,
          pointerEvents: 'none',
          background: `radial-gradient(ellipse 80% 50% at 50% -10%, var(--wx-from, rgba(37,99,235,0.25)) 0%, transparent 70%)`,
          transition: 'background 1.2s ease',
        }}
      />

      {/* ── Header ── */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: 'rgba(6,8,15,0.7)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            padding: '14px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <div
              style={{
                width: 34, height: 34, borderRadius: 10,
                background: 'linear-gradient(135deg, #38bdf8, #818cf8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(56,189,248,0.3)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="4" fill="white" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"
                  stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', lineHeight: 1 }}>
                Skye
              </div>
              <div style={{ fontSize: 9, fontWeight: 600, color: 'var(--t3)', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
                Weather
              </div>
            </div>
          </div>

          {/* Search in header */}
          <div style={{ flex: 1, maxWidth: 500 }}>
            <Search />
          </div>

          {/* Current city pill */}
          {current && (
            <div
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '6px 14px', borderRadius: 99,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: 12, color: 'var(--t2)', fontFamily: 'var(--font-body)' }}>📍</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--t1)', fontFamily: 'var(--font-body)' }}>
                {current.name}{current.sys?.country ? `, ${current.sys.country}` : ''}
              </span>
            </div>
          )}
        </div>
      </header>

      {/* ── Main content ── */}
      <main
        style={{
          flex: 1,
          position: 'relative',
          zIndex: 1,
          maxWidth: 1100,
          width: '100%',
          margin: '0 auto',
          padding: '28px 20px 48px',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        {/* Desktop layout: hero left, forecast right */}
        <div
          id="dashboard-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 20,
          }}
        >
          {/* Current weather hero */}
          <CurrentWeather />

          {/* Forecast */}
          <ForecastDetails />
        </div>
      </main>

      {/* ── Footer ── */}
      <footer
        style={{
          position: 'relative', zIndex: 1,
          borderTop: '1px solid rgba(255,255,255,0.05)',
          padding: '16px 20px',
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: 11, color: 'var(--t3)', fontFamily: 'var(--font-body)', margin: 0 }}>
          Powered by OpenWeatherMap · Built with React & Redux
        </p>
      </footer>

      {/* Responsive grid upgrade */}
      <style>{`
        @media (min-width: 1024px) {
          #dashboard-grid {
            grid-template-columns: 1fr 380px !important;
            align-items: start;
          }
        }
      `}</style>
    </div>
  )
}

export default App
