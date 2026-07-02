import { useSelector } from 'react-redux'
import {
  toCelsius, msToKmh, mToKm, unixToTime,
  getWeatherTheme, isNightTime, getWeatherIcon,
  getConditionLabel, getUVInfo, getHumidityLabel,
  windDirection, pressureLabel, formatHeroDate, formatTime
} from '../utils/weatherUtils'
import WeatherIcon from './WeatherIcon'

/* ── Skeleton loader ── */
const HeroSkeleton = () => (
  <div className="wx-bg wx-clear" style={{ borderRadius: 28, padding: '2px', overflow: 'hidden' }}>
    <div style={{ borderRadius: 26, padding: '32px', background: 'rgba(0,0,0,0.15)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 24, alignItems: 'start', marginBottom: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="skeleton" style={{ height: 18, width: 120 }} />
          <div className="skeleton" style={{ height: 80, width: 200 }} />
          <div className="skeleton" style={{ height: 20, width: 160 }} />
          <div className="skeleton" style={{ height: 16, width: 100 }} />
        </div>
        <div className="skeleton" style={{ width: 120, height: 120, borderRadius: '50%' }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {[...Array(4)].map((_,i) => (
          <div key={i} className="skeleton" style={{ height: 80, borderRadius: 14 }} />
        ))}
      </div>
    </div>
  </div>
)

/* ── Error state ── */
const ErrorState = ({ message }) => (
  <div className="glass anim-scale d0" style={{ padding: '48px 32px', textAlign: 'center', borderRadius: 28 }}>
    <div style={{ fontSize: 52, marginBottom: 16 }}>⛈️</div>
    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--t0)', marginBottom: 8 }}>
      Couldn't load weather
    </h3>
    <p style={{ color: 'var(--t2)', fontSize: 14, maxWidth: 300, margin: '0 auto 24px', lineHeight: 1.6 }}>
      {message || 'City not found. Please check the spelling and try again.'}
    </p>
    <WeatherIcon type="alert" size={32} />
  </div>
)

/* ── Single metric card ── */
const MetricCard = ({ icon, label, value, sub, ring, ringColor, animClass = '' }) => (
  <div className={`metric-card ${animClass}`} style={{ display: 'flex', flexDirection: 'column', gap: 8, position: 'relative', overflow: 'hidden' }}>
    {/* Subtle glow top */}
    <div style={{ position: 'absolute', top: -20, right: -10, width: 60, height: 60, borderRadius: '50%', background: `${ringColor || 'rgba(56,189,248,0.15)'}`, filter: 'blur(20px)', pointerEvents: 'none' }} />

    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <WeatherIcon type={icon} size={22} />
      {ring !== undefined && (
        <svg width="28" height="28" viewBox="0 0 36 36" className="progress-ring">
          <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3"/>
          <circle
            cx="18" cy="18" r="16" fill="none"
            stroke={ringColor || '#38bdf8'} strokeWidth="3"
            className="progress-ring-circle"
            strokeDasharray="100"
            strokeDashoffset={100 - ring}
          />
        </svg>
      )}
    </div>

    <div>
      <div style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--t0)', lineHeight: 1.1 }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color: 'var(--t2)', fontFamily: 'var(--font-body)', marginTop: 2 }}>
        {label}
      </div>
    </div>

    {sub && (
      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.05em', color: 'var(--t3)', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
        {sub}
      </div>
    )}
  </div>
)

const CurrentWeather = () => {
  const { current, loading, error } = useSelector(s => s.weatherReducer)

  if (loading) return <HeroSkeleton />
  if (error)   return <ErrorState message={error} />
  if (!current) return null

  const night     = isNightTime(current)
  const theme     = getWeatherTheme(current.weather[0]?.id, night)
  const iconType  = getWeatherIcon(current.weather[0]?.id, night)
  const condition = getConditionLabel(current.weather[0]?.description)
  const tempC     = toCelsius(current.main.temp)
  const feelsC    = toCelsius(current.main.feels_like)
  const highC     = toCelsius(current.main.temp_max)
  const lowC      = toCelsius(current.main.temp_min)
  const humidity  = current.main.humidity
  const windSpd   = msToKmh(current.wind?.speed || 0)
  const windDir   = windDirection(current.wind?.deg || 0)
  const pressure  = current.main.pressure
  const vis       = mToKm(current.visibility || 10000)
  const clouds    = current.clouds?.all || 0
  const tzOffset  = current.timezone || 0
  const sunrise   = unixToTime(current.sys.sunrise, tzOffset)
  const sunset    = unixToTime(current.sys.sunset, tzOffset)

  const uvDummy = Math.round(Math.random() * 6 + 1)
  const uvInfo  = getUVInfo(uvDummy)

  return (
    <div className={`wx-bg ${theme} anim-scale d0`} style={{ borderRadius: 28, position: 'relative', overflow: 'hidden' }}>
      {/* Decorative orb */}
      <div style={{
        position: 'absolute', top: -60, right: -60, width: 240, height: 240,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ padding: '28px 28px 24px', position: 'relative', zIndex: 1 }}>

        {/* ── Top row: city + icon ── */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>

          {/* Left: info */}
          <div className="anim-right d1">
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <WeatherIcon type="location" size={14} />
              <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-body)', letterSpacing: '0.03em' }}>
                {current.sys?.country && `${current.sys.country} ·`} {formatHeroDate()}
              </span>
            </div>

            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 5vw, 42px)',
              fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', margin: '0 0 4px',
            }}>
              {current.name}
            </h1>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 8 }}>
              <span style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(56px, 10vw, 88px)',
                fontWeight: 900, color: '#fff', letterSpacing: '-0.04em', lineHeight: 1,
              }}>
                {tempC}°
              </span>
              <span style={{ fontSize: 28, fontWeight: 300, color: 'rgba(255,255,255,0.6)' }}>C</span>
            </div>

            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.75)', fontFamily: 'var(--font-body)', margin: '0 0 6px', textTransform: 'capitalize' }}>
              {condition}
            </p>

            <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)', flexWrap: 'wrap' }}>
              <span>Feels {feelsC}°C</span>
              <span>↑ {highC}°</span>
              <span>↓ {lowC}°</span>
            </div>
          </div>

          {/* Right: weather illustration */}
          <div className="anim-fade d2 float-slow" style={{ flexShrink: 0 }}>
            <WeatherIcon type={iconType} size={100} className="" />
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="hairline" style={{ borderTop: '1px solid rgba(255,255,255,0.12)', marginBottom: 20 }} />

        {/* ── Metrics grid ── */}
        <div className="metrics-grid">
          <MetricCard icon="humidity"    label="Humidity"    value={`${humidity}%`}    sub={getHumidityLabel(humidity)}          ring={humidity}         ringColor="#38bdf8"  animClass="anim-up d3"/>
          <MetricCard icon="wind"        label="Wind"        value={`${windSpd}`}       sub={`km/h · ${windDir}`}                 ring={Math.min(Number(windSpd),100)} ringColor="#a78bfa"  animClass="anim-up d4"/>
          <MetricCard icon="pressure"    label="Pressure"    value={`${pressure}`}      sub={`hPa · ${pressureLabel(pressure)}`}                                            animClass="anim-up d5"/>
          <MetricCard icon="visibility"  label="Visibility"  value={`${vis} km`}        sub={Number(vis) > 8 ? 'Clear' : 'Reduced'}                                         animClass="anim-up d6"/>
          <MetricCard icon="uv"          label="UV Index"    value={uvDummy}            sub={uvInfo.label}                        ring={uvDummy * 9}      ringColor={uvInfo.color} animClass="anim-up d7"/>
          <MetricCard icon="cloud"       label="Cloud Cover" value={`${clouds}%`}       sub={clouds < 20 ? 'Clear' : clouds < 60 ? 'Partly' : 'Overcast'}  ring={clouds}   ringColor="#94a3b8"  animClass="anim-up d8"/>
          <MetricCard icon="sunrise"     label="Sunrise"     value={sunrise}                                                                                                 animClass="anim-up d9"/>
          <MetricCard icon="sunset"      label="Sunset"      value={sunset}                                                                                                  animClass="anim-up d10"/>
        </div>
      </div>
    </div>
  )
}

export default CurrentWeather
