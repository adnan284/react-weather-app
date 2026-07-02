import axios from 'axios'
import {
  FETCH_WEATHER_PENDING,
  FETCH_CURRENT_SUCCESS,
  FETCH_FORECAST_SUCCESS,
  FETCH_WEATHER_ERROR,
  SET_CITY,
} from '../constants/weatherConstants'

const API_KEY = import.meta.env.VITE_WEATHER_API
const BASE    = 'https://api.openweathermap.org/data/2.5'

/* ── Action creators ── */
export const fetchWeatherPending  = ()      => ({ type: FETCH_WEATHER_PENDING })
export const fetchCurrentSuccess  = (data)  => ({ type: FETCH_CURRENT_SUCCESS,  payload: data })
export const fetchForecastSuccess = (data)  => ({ type: FETCH_FORECAST_SUCCESS, payload: data })
export const fetchWeatherError    = (error) => ({ type: FETCH_WEATHER_ERROR,    payload: error })
export const setCity              = (city)  => ({ type: SET_CITY,               payload: city })

/* ── Async thunk ── */
export const fetchWeather = (city) => async (dispatch) => {
  dispatch(fetchWeatherPending())
  try {
    const [currentRes, forecastRes] = await Promise.all([
      axios.get(`${BASE}/weather?q=${city}&appid=${API_KEY}`),
      axios.get(`${BASE}/forecast?q=${city}&appid=${API_KEY}`),
    ])
    dispatch(fetchCurrentSuccess(currentRes.data))
    dispatch(fetchForecastSuccess(forecastRes.data.list))
  } catch (err) {
    dispatch(fetchWeatherError(err.response?.data?.message || err.message))
  }
}
