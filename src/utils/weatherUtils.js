/* ─────────────────────────────────────────────
   WEATHER UTILITY FUNCTIONS
───────────────────────────────────────────── */

/** Kelvin → Celsius */
export const toCelsius = (k) => (k - 273.15).toFixed(1)

/** Kelvin → Fahrenheit */
export const toFahrenheit = (k) => ((k - 273.15) * 9/5 + 32).toFixed(1)

/** m/s → km/h */
export const msToKmh = (ms) => (ms * 3.6).toFixed(1)

/** m → km */
export const mToKm = (m) => (m / 1000).toFixed(1)

/** Unix timestamp → HH:MM */
export const unixToTime = (unix, tz = 0) => {
  const d = new Date((unix + tz) * 1000)
  return d.toUTCString().slice(17, 22)
}

/** Format date string from dt_txt e.g. "2024-01-15 12:00:00" → "Mon 15 Jan" */
export const formatForecastDate = (dtTxt) => {
  const d = new Date(dtTxt)
  return {
    day:  d.toLocaleDateString('en-US', { weekday: 'short' }),
    date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    hour: d.toLocaleTimeString('en-US', { hour: '2-digit', hour12: true }),
  }
}

/** Full date string for hero */
export const formatHeroDate = () => {
  const d = new Date()
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
}

/** Current time HH:MM AM/PM */
export const formatTime = () => {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
}

/** OWM weather code → theme class */
export const getWeatherTheme = (code, isNight = false) => {
  if (isNight) return 'wx-night'
  if (!code) return 'wx-clear'
  if (code >= 200 && code < 300) return 'wx-storm'
  if (code >= 300 && code < 600) return 'wx-rain'
  if (code >= 600 && code < 700) return 'wx-snow'
  if (code >= 700 && code < 800) return 'wx-mist'
  if (code === 800) return 'wx-clear'
  if (code > 800) return 'wx-clouds'
  return 'wx-clear'
}

/** Check if it's night based on sunrise/sunset */
export const isNightTime = (current) => {
  if (!current?.sys) return false
  const now = Math.floor(Date.now() / 1000)
  return now < current.sys.sunrise || now > current.sys.sunset
}

/** OWM condition code → SVG weather icon JSX string identifier */
export const getWeatherIcon = (code, isNight = false, size = 64) => {
  if (!code) return 'sun'
  if (code >= 200 && code < 300) return 'thunderstorm'
  if (code >= 300 && code < 400) return 'drizzle'
  if (code >= 500 && code < 600) return 'rain'
  if (code >= 600 && code < 700) return 'snow'
  if (code >= 700 && code < 800) return 'mist'
  if (code === 800) return isNight ? 'moon' : 'sun'
  if (code === 801 || code === 802) return isNight ? 'cloud-moon' : 'cloud-sun'
  if (code >= 803) return 'clouds'
  return 'sun'
}

/** OWM condition description → human readable */
export const getConditionLabel = (description) => {
  if (!description) return ''
  return description.charAt(0).toUpperCase() + description.slice(1)
}

/** UV index → risk label + color */
export const getUVInfo = (uvi) => {
  if (uvi === undefined || uvi === null) return { label: 'N/A', color: '#94a3b8' }
  if (uvi <= 2)  return { label: 'Low',       color: '#4ade80' }
  if (uvi <= 5)  return { label: 'Moderate',  color: '#fbbf24' }
  if (uvi <= 7)  return { label: 'High',      color: '#fb923c' }
  if (uvi <= 10) return { label: 'Very High', color: '#f87171' }
  return           { label: 'Extreme',       color: '#c084fc' }
}

/** Humidity → label */
export const getHumidityLabel = (h) => {
  if (h < 30) return 'Dry'
  if (h < 60) return 'Comfortable'
  if (h < 80) return 'Humid'
  return 'Very Humid'
}

/** Wind direction degrees → cardinal */
export const windDirection = (deg) => {
  const dirs = ['N','NE','E','SE','S','SW','W','NW']
  return dirs[Math.round(deg / 45) % 8]
}

/** Pressure → label */
export const pressureLabel = (hPa) => {
  if (hPa < 1000) return 'Low'
  if (hPa < 1013) return 'Normal'
  if (hPa < 1025) return 'High'
  return 'Very High'
}

/** Group forecast list into daily summaries (one per day) */
export const groupForecastByDay = (list) => {
  if (!list) return []
  const days = {}
  list.forEach(item => {
    const date = item.dt_txt.split(' ')[0]
    if (!days[date]) days[date] = []
    days[date].push(item)
  })
  return Object.entries(days).slice(0, 7).map(([date, items]) => {
    const noon = items.find(i => i.dt_txt.includes('12:00')) || items[Math.floor(items.length/2)]
    const temps = items.map(i => i.main.temp)
    return {
      date,
      dt_txt: noon.dt_txt,
      main:   { ...noon.main, temp_min: Math.min(...temps), temp_max: Math.max(...temps) },
      weather: noon.weather,
      wind:    noon.wind,
      pop:     Math.max(...items.map(i => i.pop || 0)),
    }
  })
}

/** Get next 8 hourly items from forecast list */
export const getHourlyForecast = (list) => {
  if (!list) return []
  return list.slice(0, 8)
}
