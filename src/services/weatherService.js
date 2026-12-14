import axios from "axios";
import { formatDate, formatDay, formatHour, formatTime, formatWeekday } from "../utils/dateTime";

const API_KEY = import.meta.env.VITE_OWM_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const DEFAULT_CITIES = ["London", "Kyiv", "Milan"]

export const saveCityNames = cities => {
    const names = cities.map(city => city.city)
}

export const getWeather = async (cityName) => {
    const currentResponse = await axios.get(`${BASE_URL}/weather`, {
        params: { q: cityName, units: "metric", appid: API_KEY }
    })

    const currentData = currentResponse.data

    const forecastResponse = await axios.get(`${BASE_URL}/forecast`, {
        params: { q: cityName, units: "metric", appid: API_KEY }
    })

    const forecastData = forecastResponse.data.list
    const hourly = forecastData.slice(0, 8).map(item => ({
        label: formatHour(item.dt),
        temp: Math.round(item.main.temp)
    }))

    const weekly = forecastData.filter(item => item.dt_txt.includes("12:00:00")).map(item => ({
        day: formatDay(item.dt),
        condition: item.weather[0].description,
        max: Math.round(item.main.temp_max),
        min: Math.round(item.main.temp_min),
    }))

    return {
        id: String(currentData.id),
        city: currentData.city,
        country: currentData.sys.country,
        temp: Math.round(currentData.main.temp),
        condition: currentData.weather[0].description,
        time: formatTime(currentData.dt, currentData.timezone),
        date: formatDate(),
        weekday: formatWeekday(),
        feelsLike: Math.round(currentData.main.feels_like),
        min: Math.round(currentData.main.temp_min),
        max: Math.round(currentData.main.temp_max),
        humidity: currentData.main.humidity,
        pressure: currentData.main.pressure,
        wind: currentData.wind.speed,
        visibility: currentData.visibility >= 10000 ? "Unlimited" : `${currentData.visibility / 1000} km`,
        hourly,
        weekly,
        favorite: false
    }

}

export const getCities = async (names) => {
    const cities = []
    for (const name of names) {
        const city = await getWeather(name)
        cities.push(city)
    }
    return cities
}