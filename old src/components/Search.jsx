import { useDispatch, useSelector } from "react-redux"
import { fetchWeather, setCity } from "../store/action/weatherAction";

const Search = () => {

    const city = useSelector(state => state.weatherReducer.city)
    const dispatch = useDispatch();

    const handleInput = (e) => {
        dispatch(setCity(e.target.value))
    }
    const handleSearchButton = () => {
        dispatch(fetchWeather(city))
    }

    return (
        <div className="join max-w-1/2 w-full flex gap-2">
            <label className="input flex-1 border border-white/10">
                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                    >
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.3-4.3"></path>
                    </g>
                </svg>
                <input
                    required
                    type="search"
                    placeholder="Search"
                    value={city}
                    onChange={handleInput}
                    className="px-3"
                />
            </label>
            <button className="btn btn-info border-transparent" onClick={handleSearchButton}>Search</button>
        </div>
    )
}

export default Search
