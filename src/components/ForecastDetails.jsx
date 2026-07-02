import { useSelector } from 'react-redux'
import {
  toCelsius, groupForecastByDay, getHourlyForecast,
  formatForecastDate, getWeatherIcon, getWeatherTheme, isNightTime
} from '../utils/weatherUtils'
import WeatherIcon from './WeatherIcon'
import { useState } from 'react'

/* ── Skeleton ── */
const ForecastSkeleton = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
    {/* Hourly skeleton */}
    <div className="glass" style={{ padding: '20px 24px' }}>
      <div className="skeleton" style={{ height: 14, width: 140, marginBottom: 16 }} />
      <div style={{ display: 'flex', gap: 12, overflowX: 'hidden' }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} className="skeleton" style={{ width: 80, height: 110, borderRadius: 14, flexShrink: 0 }} />
        ))}
      </div>
    </div>
    {/* Daily skeleton */}
    <div className="glass" style={{ padding: '20px 24px' }}>
      <div className="skeleton" style={{ height: 14, width: 120, marginBottom: 16 }} />
      {[...Array(5)].map((_, i) => (
        <div key={i} className="skeleton" style={{ height: 52, borderRadius: 12, marginBottom: 10 }} />
      ))}
    </div>
  </div>
)

/* ── Section header ── */
const SectionHeader = ({ label, count }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
    <div style={{ width: 3, height: 18, borderRadius: 99, background: 'linear-gradient(180deg, #38bdf8, #818cf8)' }} />
    <h2 style={{
      fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700,
      color: 'var(--t0)', margin: 0, letterSpacing: '-0.01em',
    }}>
      {label}
    </h2>
    {count && (
      <span style={{
        fontSize: 10, fontWeight: 700, padding: '1px 8px', borderRadius: 99,
        background: 'rgba(56,189,248,0.12)', color: '#38bdf8', border: '1px solid rgba(56,189,248,0.2)',
        fontFamily: 'var(--font-body)',
      }}>
        {count}
      </span>
    )}
  </div>
)

/* ── Hourly card ── */
const HourlyCard = ({ item, isFirst, animClass }) => {
  const { hour } = formatForecastDate(item.dt_txt)
  const night    = false
  const iconType = getWeatherIcon(item.weather[0]?.id, night)
  const temp     = toCelsius(item.main.temp)
  const pop      = Math.round((item.pop || 0) * 100)

  return (
    <div
      className={`forecast-card ${isFirst ? 'active' : ''} ${animClass}`}
      style={{ padding: '14px 12px', textAlign: 'center', minWidth: 80, opacity: 0, animationFillMode: 'forwards' }}
    >
      <div style={{ fontSize: 11, fontWeight: 600, color: isFirst ? 'var(--t0)' : 'var(--t2)', fontFamily: 'var(--font-body)', marginBottom: 8 }}>
        {isFirst ? 'Now' : hour}
      </div>

      <WeatherIcon type={iconType} size={32} />

      <div style={{
        fontSize: 15, fontWeight: 700, fontFamily: 'var(--font-display)',
        color: 'var(--t0)', margin: '8px 0 6px',
      }}>
        {temp}°
      </div>

      {pop > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
          <WeatherIcon type="raindrop" size={10} />
          <span style={{ fontSize: 10, color: '#60a5fa', fontFamily: 'var(--font-body)', fontWeight: 600 }}>
            {pop}%
          </span>
        </div>
      )}
    </div>
  )
}

/* ── Daily row card ── */
const DailyCard = ({ item, minTemp, maxTemp, globalMin, globalMax, animClass }) => {
  const { day, date } = formatForecastDate(item.dt_txt)
  const night         = false
  const iconType      = getWeatherIcon(item.weather[0]?.id, night)
  const condition     = item.weather[0]?.main || ''
  const pop           = Math.round((item.pop || 0) * 100)

  // temp bar position relative to global range
  const range      = globalMax - globalMin || 1
  const barStart   = ((minTemp - globalMin) / range) * 100
  const barWidth   = ((maxTemp - minTemp) / range) * 100

  return (
    <div
      className={`glass-sm ${animClass}`}
      style={{
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        opacity: 0,
        animationFillMode: 'forwards',
        transition: 'background 0.2s ease, border-color 0.2s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.16)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'var(--glass-bg)'
        e.currentTarget.style.borderColor = 'var(--glass-border)'
      }}
    >
      {/* Day */}
      <div style={{ width: 38, flexShrink: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--t0)', fontFamily: 'var(--font-display)' }}>
          {day}
        </div>
        <div style={{ fontSize: 10, color: 'var(--t3)', fontFamily: 'var(--font-body)' }}>
          {date}
        </div>
      </div>

      {/* Icon + condition */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, width: 90, flexShrink: 0 }}>
        <WeatherIcon type={iconType} size={26} />
        <span style={{ fontSize: 11, color: 'var(--t2)', fontFamily: 'var(--font-body)', lineHeight: 1.3 }}>
          {condition}
        </span>
      </div>

      {/* Rain chance */}
      {pop > 0 ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, width: 36, flexShrink: 0 }}>
          <WeatherIcon type="raindrop" size={12} />
          <span style={{ fontSize: 11, color: '#60a5fa', fontFamily: 'var(--font-body)', fontWeight: 600 }}>
            {pop}%
          </span>
        </div>
      ) : <div style={{ width: 36 }} />}

      {/* Temp range + bar */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 12, color: 'var(--t3)', fontFamily: 'var(--font-display)', fontWeight: 600, width: 32, textAlign: 'right' }}>
          {minTemp}°
        </span>

        {/* Bar */}
        <div style={{ flex: 1, height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 99, position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute',
            left: `${barStart}%`,
            width: `${Math.max(barWidth, 8)}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #60a5fa, #fbbf24)',
            borderRadius: 99,
            transition: 'width 0.8s cubic-bezier(.4,0,.2,1), left 0.8s cubic-bezier(.4,0,.2,1)',
          }} />
        </div>

        <span style={{ fontSize: 12, color: 'var(--t0)', fontFamily: 'var(--font-display)', fontWeight: 700, width: 32 }}>
          {maxTemp}°
        </span>
      </div>
    </div>
  )
}

/* ── Main ForecastDetails ── */
const ForecastDetails = () => {
  const { current, forecast, error, loading } = useSelector(s => s.weatherReducer)
  const [activeTab, setActiveTab] = useState('hourly')

  if (loading) return <ForecastSkeleton />
  if (error || !current || !forecast) return null

  const hourly  = getHourlyForecast(forecast)
  const daily   = groupForecastByDay(forecast)

  // global min/max for temp bar scaling
  const allTemps  = daily.flatMap(d => [Number(toCelsius(d.main.temp_min)), Number(toCelsius(d.main.temp_max))])
  const globalMin = Math.min(...allTemps)
  const globalMax = Math.max(...allTemps)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>

      {/* ── Tab bar ── */}
      <div
        className="anim-up d0"
        style={{
          display: 'flex',
          gap: 4,
          padding: '4px',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 14,
          width: 'fit-content',
          opacity: 0,
          animationFillMode: 'forwards',
        }}
      >
        {[
          { key: 'hourly', label: '⏱ Hourly' },
          { key: 'daily',  label: '📅 7-Day'  },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: '8px 20px',
              borderRadius: 10,
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              fontSize: 13,
              fontWeight: 600,
              transition: 'all 0.2s ease',
              background: activeTab === tab.key
                ? 'linear-gradient(135deg, rgba(56,189,248,0.2), rgba(129,140,248,0.2))'
                : 'transparent',
              color: activeTab === tab.key ? 'var(--t0)' : 'var(--t3)',
              borderColor: activeTab === tab.key ? 'rgba(56,189,248,0.3)' : 'transparent',
              outline: activeTab === tab.key ? '1px solid rgba(56,189,248,0.25)' : 'none',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Hourly forecast ── */}
      {activeTab === 'hourly' && (
        <div
          className="glass anim-up d1"
          style={{ padding: '20px 20px 20px', opacity: 0, animationFillMode: 'forwards' }}
        >
          <SectionHeader label="Hourly Forecast" count={`${hourly.length}h`} />

          <div
            className="no-scrollbar"
            style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }}
          >
            {hourly.map((item, i) => (
              <HourlyCard
                key={i}
                item={item}
                isFirst={i === 0}
                animClass={`anim-up d${Math.min(i + 2, 10)}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* ── Daily forecast ── */}
      {activeTab === 'daily' && (
        <div
          className="glass anim-up d1"
          style={{ padding: '20px', opacity: 0, animationFillMode: 'forwards' }}
        >
          <SectionHeader label="7-Day Forecast" count={`${daily.length} days`} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {daily.map((item, i) => (
              <DailyCard
                key={i}
                item={item}
                minTemp={Number(toCelsius(item.main.temp_min))}
                maxTemp={Number(toCelsius(item.main.temp_max))}
                globalMin={globalMin}
                globalMax={globalMax}
                animClass={`anim-up d${Math.min(i + 2, 10)}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ForecastDetails
