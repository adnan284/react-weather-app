import { FETCH_CURRENT_SUCCESS, FETCH_FORECAST_SUCCESS, FETCH_WEATHER_ERROR, FETCH_WEATHER_PENDING, SET_CITY } from '../constants/weatherConstants'
import axios from 'axios'
const API_KEY = import.meta.env.VITE_WEATHER_API

export const fetchWeatherPending = () => {
    return {
        type: FETCH_WEATHER_PENDING,
    }
}

export const fetchCurrentSuccess = (data) => {
    return {
        type: FETCH_CURRENT_SUCCESS,
        payload: data
    }
}

export const fetchForecastSuccess = (data) => {
    return {
        type: FETCH_FORECAST_SUCCESS,
        payload: data
    }
}

export const fetchWeatherError = (error) => {
    return {
        type: FETCH_WEATHER_ERROR,
        payload: error
    }
}

export const setCity = (city) => {
    return {
        type: SET_CITY,
        payload: city
    }
}

export const fetchWeather = (city) => {
    return async (dispatch) => {

        dispatch(fetchWeatherPending())

        try {
            const currentResponse = await axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`)
            const forecastReponse = await axios(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}`)
            dispatch(fetchCurrentSuccess(currentResponse.data))
            dispatch(fetchForecastSuccess(forecastReponse.data.list))
        }
        catch (error) {
            console.log(error.response?.data);
            console.log(error.message);

            dispatch(
                fetchWeatherError(
                    error.response?.data?.message || error.message
                )
            );
        }

    }
}