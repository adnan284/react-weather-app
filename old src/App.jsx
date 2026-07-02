/* eslint-disable react-hooks/exhaustive-deps */
import { useDispatch, useSelector } from 'react-redux'
import { fetchWeather } from './store/action/weatherAction'
import { useEffect } from 'react';
import Search from './components/Search';
import CurrentWeather from './components/CurrentWeather';
import ForecastDetails from './components/ForecastDetails';

function App() {

  const dispatch = useDispatch();
  const city = useSelector(state => state.weatherReducer.city);

  useEffect(() => {
    dispatch(fetchWeather(city));
  }, []);

  return (
    <div className='max-w-6xl w-full min-h-screen mx-auto my-10 flex flex-col gap-10 items-center '>
      <h1 className='text-6xl font-bold bg-linear-120 from-sky-600 to-yellow-400 p-5 bg-clip-text text-transparent'>Weather App</h1>
      <Search />
      <CurrentWeather />
      <ForecastDetails />
    </div>
  )
}

export default App
