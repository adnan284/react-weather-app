import { useSelector } from "react-redux"

const ForecastDetails = () => {

    const { current, forecast, error } = useSelector(state => state.weatherReducer)
    if (error) return <p>{error}</p>
    if (!current) return null;

    return (
        <div>
            <div className="card bg-sky-600 rounded-xl text-neutral-content w-96">
                <div className="card-body items-center text-center">
                    <h1>Four days forecast</h1>
                    {
                        forecast.map((item, index) => {
                            return (
                                <p key={index}>{item?.dt_txt} - {(item?.main?.temp - 273).toFixed(1)} °C</p>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default ForecastDetails
