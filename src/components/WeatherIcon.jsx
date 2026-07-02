/* ─────────────────────────────────────────────
   WEATHER ICON COMPONENT
   Pure SVG inline icons — no external deps
───────────────────────────────────────────── */

const icons = {

  sun: ({ size, color = '#fbbf24' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="13" fill={color} opacity="0.95"/>
      <g stroke={color} strokeWidth="2.5" strokeLinecap="round">
        <line x1="32" y1="8"  x2="32" y2="14"/>
        <line x1="32" y1="50" x2="32" y2="56"/>
        <line x1="8"  y1="32" x2="14" y2="32"/>
        <line x1="50" y1="32" x2="56" y2="32"/>
        <line x1="16.7" y1="16.7" x2="20.9" y2="20.9"/>
        <line x1="43.1" y1="43.1" x2="47.3" y2="47.3"/>
        <line x1="47.3" y1="16.7" x2="43.1" y2="20.9"/>
        <line x1="20.9" y1="43.1" x2="16.7" y2="47.3"/>
      </g>
    </svg>
  ),

  moon: ({ size, color = '#a78bfa' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M44 36a18 18 0 1 1-20-24 14 14 0 0 0 20 24z" fill={color} opacity="0.9"/>
      <circle cx="48" cy="12" r="2.5" fill={color} opacity="0.5"/>
      <circle cx="52" cy="22" r="1.5" fill={color} opacity="0.35"/>
      <circle cx="44" cy="8"  r="1"   fill={color} opacity="0.25"/>
    </svg>
  ),

  'cloud-sun': ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <circle cx="24" cy="24" r="9" fill="#fbbf24" opacity="0.9"/>
      <g stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" opacity="0.7">
        <line x1="24" y1="10" x2="24" y2="14"/>
        <line x1="10" y1="24" x2="14" y2="24"/>
        <line x1="14.1" y1="14.1" x2="16.9" y2="16.9"/>
        <line x1="33.1" y1="14.1" x2="30.3" y2="16.9"/>
      </g>
      <path d="M48 42H20a10 10 0 0 1 0-20c.5 0 1 0 1.5.1A10 10 0 0 1 38 16a10 10 0 0 1 9.9 10.8A8 8 0 0 1 48 42z"
        fill="#94a3b8" opacity="0.9"/>
    </svg>
  ),

  'cloud-moon': ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M26 18a8 8 0 1 1-8-10 6 6 0 0 0 8 10z" fill="#a78bfa" opacity="0.8"/>
      <path d="M50 44H22a10 10 0 0 1 0-20c.5 0 1 0 1.5.1A10 10 0 0 1 40 18a10 10 0 0 1 9.9 10.8A8 8 0 0 1 50 44z"
        fill="#64748b" opacity="0.9"/>
    </svg>
  ),

  clouds: ({ size, color = '#94a3b8' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M50 44H16a12 12 0 0 1 0-24c.6 0 1.2 0 1.8.1A12 12 0 0 1 40 12a12 12 0 0 1 11.9 13A10 10 0 0 1 50 44z"
        fill={color} opacity="0.75"/>
      <path d="M44 52H20a8 8 0 0 1 0-16c.4 0 .8 0 1.2.1A8 8 0 0 1 34 30a8 8 0 0 1 7.9 8.7A6 6 0 0 1 44 52z"
        fill={color} opacity="0.55"/>
    </svg>
  ),

  rain: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M50 36H16a12 12 0 0 1 0-24c.6 0 1.2 0 1.8.1A12 12 0 0 1 40 4a12 12 0 0 1 11.9 13A10 10 0 0 1 50 36z"
        fill="#64748b" opacity="0.85"/>
      <g stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" opacity="0.9">
        <line x1="22" y1="42" x2="18" y2="52"/>
        <line x1="32" y1="42" x2="28" y2="52"/>
        <line x1="42" y1="42" x2="38" y2="52"/>
        <line x1="27" y1="48" x2="23" y2="58"/>
        <line x1="37" y1="48" x2="33" y2="58"/>
      </g>
    </svg>
  ),

  drizzle: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M48 34H18a10 10 0 0 1 0-20c.5 0 1 0 1.5.1A10 10 0 0 1 38 8a10 10 0 0 1 9.9 10.8A8 8 0 0 1 48 34z"
        fill="#94a3b8" opacity="0.8"/>
      <g stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" opacity="0.8">
        <line x1="22" y1="40" x2="20" y2="48"/>
        <line x1="32" y1="40" x2="30" y2="48"/>
        <line x1="42" y1="40" x2="40" y2="48"/>
        <line x1="27" y1="46" x2="25" y2="54"/>
        <line x1="37" y1="46" x2="35" y2="54"/>
      </g>
    </svg>
  ),

  thunderstorm: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M50 32H16a12 12 0 0 1 0-24c.6 0 1.2 0 1.8.1A12 12 0 0 1 40 0a12 12 0 0 1 11.9 13A10 10 0 0 1 50 32z"
        fill="#374151" opacity="0.9"/>
      <path d="M36 32l-8 14h7l-7 18 16-20h-8l6-12H36z" fill="#fbbf24" opacity="0.95"/>
      <g stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" opacity="0.6">
        <line x1="16" y1="38" x2="14" y2="44"/>
        <line x1="48" y1="38" x2="46" y2="44"/>
      </g>
    </svg>
  ),

  snow: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M50 36H16a12 12 0 0 1 0-24c.6 0 1.2 0 1.8.1A12 12 0 0 1 40 4a12 12 0 0 1 11.9 13A10 10 0 0 1 50 36z"
        fill="#7dd3fc" opacity="0.6"/>
      <g fill="#bae6fd" opacity="0.9">
        <circle cx="22" cy="46" r="3"/>
        <circle cx="32" cy="50" r="3"/>
        <circle cx="42" cy="46" r="3"/>
        <circle cx="17" cy="56" r="2.5"/>
        <circle cx="27" cy="58" r="2.5"/>
        <circle cx="37" cy="58" r="2.5"/>
        <circle cx="47" cy="56" r="2.5"/>
      </g>
    </svg>
  ),

  mist: ({ size, color = '#94a3b8' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <g stroke={color} strokeWidth="3" strokeLinecap="round" opacity="0.7">
        <line x1="10" y1="24" x2="54" y2="24"/>
        <line x1="14" y1="32" x2="50" y2="32"/>
        <line x1="10" y1="40" x2="54" y2="40"/>
        <line x1="16" y1="48" x2="48" y2="48"/>
      </g>
    </svg>
  ),

  wind: ({ size, color = '#60a5fa' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M8 24h30a8 8 0 1 0-8-8" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9"/>
      <path d="M8 32h38a6 6 0 1 1-6 6" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7"/>
      <path d="M8 40h20a5 5 0 1 0-5-5" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.5"/>
    </svg>
  ),

  humidity: ({ size, color = '#38bdf8' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M32 8C32 8 16 26 16 38a16 16 0 0 0 32 0C48 26 32 8 32 8z"
        fill={color} opacity="0.2" stroke={color} strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="M24 42a8 4 0 0 0 10 2" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" fill="none"/>
    </svg>
  ),

  pressure: ({ size, color = '#a78bfa' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="18" stroke={color} strokeWidth="2.5" fill="none" opacity="0.7"/>
      <path d="M32 32l8-12" stroke={color} strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M32 32l-4 8" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="32" cy="32" r="2.5" fill={color}/>
      <path d="M20 48 Q32 56 44 48" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4"/>
    </svg>
  ),

  visibility: ({ size, color = '#4ade80' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M8 32C8 32 18 18 32 18s24 14 24 14-10 14-24 14S8 32 8 32z"
        stroke={color} strokeWidth="2.5" fill="none" opacity="0.8"/>
      <circle cx="32" cy="32" r="7" stroke={color} strokeWidth="2.5" fill="none"/>
      <circle cx="32" cy="32" r="3" fill={color} opacity="0.7"/>
    </svg>
  ),

  sunrise: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M12 44h40" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M32 36a10 10 0 0 1 10 10H22a10 10 0 0 1 10-10z" fill="#fbbf24" opacity="0.8"/>
      <path d="M32 8v10M18.7 18.7l7 7M45.3 18.7l-7 7" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M26 40l-4 4M38 40l4 4" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
    </svg>
  ),

  sunset: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M12 44h40" stroke="#fb923c" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M32 36a10 10 0 0 1 10 10H22a10 10 0 0 1 10-10z" fill="#fb923c" opacity="0.8"/>
      <path d="M32 18v-10M18.7 18.7l7 7M45.3 18.7l-7 7" stroke="#fb923c" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M26 28l-4-4M38 28l4-4" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
    </svg>
  ),

  thermometer: ({ size, color = '#f87171' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <rect x="28" y="10" width="8" height="32" rx="4" stroke={color} strokeWidth="2.5" fill="none"/>
      <rect x="29.5" y="24" width="5" height="18" rx="2.5" fill={color} opacity="0.6"/>
      <circle cx="32" cy="46" r="7" stroke={color} strokeWidth="2.5" fill={color} fillOpacity="0.3"/>
      <circle cx="32" cy="46" r="4" fill={color} opacity="0.8"/>
    </svg>
  ),

  uv: ({ size, color = '#fbbf24' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="28" r="10" fill={color} opacity="0.85"/>
      <g stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity="0.7">
        <line x1="32" y1="8"  x2="32" y2="13"/>
        <line x1="32" y1="43" x2="32" y2="48"/>
        <line x1="12" y1="28" x2="17" y2="28"/>
        <line x1="47" y1="28" x2="52" y2="28"/>
        <line x1="17.7" y1="13.7" x2="21.2" y2="17.2"/>
        <line x1="42.8" y1="38.8" x2="46.3" y2="42.3"/>
        <line x1="46.3" y1="13.7" x2="42.8" y2="17.2"/>
        <line x1="21.2" y1="38.8" x2="17.7" y2="42.3"/>
      </g>
      <text x="32" y="32" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">UV</text>
    </svg>
  ),

  cloud: ({ size, color = '#94a3b8' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M48 44H16a12 12 0 0 1 0-24c.6 0 1.2 0 1.8.1A12 12 0 0 1 38 12a12 12 0 0 1 11.9 13A10 10 0 0 1 48 44z"
        fill={color} opacity="0.75"/>
    </svg>
  ),

  'search': ({ size, color = 'currentColor' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.35-4.35"/>
    </svg>
  ),

  'location': ({ size, color = 'currentColor' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a7 7 0 0 1 7 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 0 1 7-7z"/>
      <circle cx="12" cy="9" r="2.5"/>
    </svg>
  ),

  'refresh': ({ size, color = 'currentColor' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
      <path d="M3 3v5h5"/>
    </svg>
  ),

  'alert': ({ size, color = '#f87171' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m10.29 3.86-8.29 14a2 2 0 0 0 1.71 3h16.58a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),

  'raindrop': ({ size, color = '#60a5fa' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} fillOpacity="0.7">
      <path d="M12 2C12 2 5 10 5 15a7 7 0 0 0 14 0C19 10 12 2 12 2z"/>
    </svg>
  ),
}

const WeatherIcon = ({ type = 'sun', size = 48, className = '' }) => {
  const IconComp = icons[type] || icons.sun
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', lineHeight: 0 }}>
      <IconComp size={size} />
    </span>
  )
}

export default WeatherIcon
