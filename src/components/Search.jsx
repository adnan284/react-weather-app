import { useDispatch, useSelector } from 'react-redux'
import { useState, useRef } from 'react'
import { fetchWeather, setCity } from '../store/action/weatherAction'
import WeatherIcon from './WeatherIcon'

const POPULAR = ['London', 'New York', 'Tokyo', 'Paris', 'Dubai', 'Sydney', 'Lahore', 'Karachi']

const Search = () => {
  const dispatch   = useDispatch()
  const city       = useSelector(s => s.weatherReducer.city)
  const loading    = useSelector(s => s.weatherReducer.loading)
  const [focused,  setFocused]  = useState(false)
  const [suggestions, setSuggestions] = useState(false)
  const inputRef   = useRef(null)

  const handleInput = (e) => {
    dispatch(setCity(e.target.value))
    setSuggestions(e.target.value.length === 0)
  }

  const handleSearch = () => {
    if (!city.trim()) return
    dispatch(fetchWeather(city.trim()))
    setSuggestions(false)
    inputRef.current?.blur()
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSearch()
    if (e.key === 'Escape') { setSuggestions(false); inputRef.current?.blur() }
  }

  const pickCity = (c) => {
    dispatch(setCity(c))
    dispatch(fetchWeather(c))
    setSuggestions(false)
  }

  const showDropdown = focused && suggestions

  return (
    <div className="wx-search anim-down d0" style={{ position: 'relative', maxWidth: 560, width: '100%', margin: '0 auto' }}>

      {/* ── Search Icon ── */}
      <div className="wx-search-icon" style={{ position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)', zIndex: 2, pointerEvents: 'none' }}>
        {loading ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round"
            style={{ animation: 'spin-cw 0.85s linear infinite' }}>
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5" fill="none"/>
          </svg>
        ) : (
          <WeatherIcon type="search" size={18} />
        )}
      </div>

      {/* ── Input ── */}
      <input
        ref={inputRef}
        type="text"
        value={city}
        onChange={handleInput}
        onFocus={() => { setFocused(true); setSuggestions(city.length === 0) }}
        onBlur={() => { setTimeout(() => { setFocused(false); setSuggestions(false) }, 180) }}
        onKeyDown={handleKey}
        placeholder="Search city, e.g. London..."
        aria-label="Search weather by city"
        style={{ paddingRight: 110 }}
      />

      {/* ── Location icon inside input ── */}
      <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', gap: 6 }}>
        <button
          onClick={handleSearch}
          disabled={loading || !city.trim()}
          style={{
            padding: '7px 18px',
            borderRadius: 99,
            background: city.trim() ? 'linear-gradient(135deg, #38bdf8, #818cf8)' : 'rgba(255,255,255,0.08)',
            border: 'none',
            color: city.trim() ? '#fff' : 'rgba(255,255,255,0.3)',
            fontSize: 13,
            fontWeight: 600,
            cursor: city.trim() ? 'pointer' : 'not-allowed',
            fontFamily: 'var(--font-body)',
            transition: 'all 0.2s ease',
            whiteSpace: 'nowrap',
            letterSpacing: '0.01em',
          }}
          onMouseEnter={e => { if (city.trim()) { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(56,189,248,0.35)' }}}
          onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none' }}
        >
          {loading ? 'Searching…' : 'Search'}
        </button>
      </div>

      {/* ── Dropdown ── */}
      {showDropdown && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 8px)',
          left: 0, right: 0,
          background: 'rgba(20,24,32,0.97)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
          zIndex: 100,
          animation: 'slideDown 0.2s ease forwards',
        }}>
          <div style={{ padding: '10px 16px 6px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--t3)', fontFamily: 'var(--font-body)' }}>
            Popular Cities
          </div>
          {POPULAR.map(c => (
            <button
              key={c}
              onMouseDown={() => pickCity(c)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 16px',
                background: 'transparent',
                border: 'none',
                color: 'var(--t1)',
                fontSize: 14,
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'var(--font-body)',
                transition: 'background 0.15s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span style={{ fontSize: 16 }}>📍</span>
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default Search
