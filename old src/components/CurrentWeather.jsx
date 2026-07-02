import { useSelector } from "react-redux"

const CurrentWeather = () => {

    const { current, loading, error } = useSelector(state => state.weatherReducer)

    if (loading) return <h1>Loading...</h1>
    if (error) return <p>{error}</p>
    if (!current) return null;
    
    return (
        <div>
            <div className="card bg-sky-600 rounded-xl text-neutral-content w-96">
                <div className="card-body items-center text-center">
                    <h2 className="card-title">{current?.name}</h2>
                    <p>Current : {(current?.main?.temp - 273).toFixed(1)} °C</p>
                    <p>Weather : {current?.weather.map(item => item.description)}</p>
                    <p>Humidity : {current?.main?.humidity}%</p>
                </div>
            </div>
        </div>
    )
}

export default CurrentWeather
