import React, { useEffect, useState, useRef } from 'react'
import './Weather.css'

import Search_icon from '../assets/Search.png'
import Clear from '../assets/Clear.png'
import Humidity from '../assets/Humidity.png'
import Cloud from '../assets/Cloud.png'
import Drizzle from '../assets/Drizzle.png'
import Rain from '../assets/Rain.png'
import Snow from '../assets/Snow.png'
import Wind from '../assets/Wind.png'

const Weather = () => {

  const inputRef = useRef()

  const [weatherData, setWeatherData] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const allIcons = {
    "01d": Clear,
    "01n": Clear,
    "02d": Cloud,
    "02n": Cloud,
    "03d": Cloud,
    "03n": Cloud,
    "04d": Cloud,
    "04n": Cloud,
    "09d": Drizzle,
    "09n": Drizzle,
    "10d": Rain,
    "10n": Rain,
    "13d": Snow,
    "13n": Snow
  }

  const search = async (city) => {

    if (city.trim() === "") {
      setError("Please enter city name")
      return
    }

    try {

      setLoading(true)
      setError("")

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_API_KEY}`

      const response = await fetch(url)
      const data = await response.json()

      if (!response.ok) {
        setError(data.message)
        setWeatherData(false)
        setLoading(false)
        return
      }

      const icon = allIcons[data.weather[0].icon] || Clear

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: Math.floor(data.wind.speed * 3.6),
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon
      })

      setLoading(false)

    } catch (error) {

      setWeatherData(false)
      setLoading(false)
      setError("Something went wrong")

      console.log("Error in fetching weather data:", error)

    }
  }

  useEffect(() => {
    search("London")
  }, [])

  return (
    <div className='weather'>

      <div className="search-bar">

        <input
          ref={inputRef}
          type="text"
          placeholder='Search City'
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              search(inputRef.current.value)
            }
          }}
        />

        <img
          src={Search_icon}
          alt="Search"
          onClick={() => search(inputRef.current.value)}
        />

      </div>

      {loading && <p className='loading'>Loading...</p>}

      {error && <p className='error'>{error}</p>}

      {weatherData ? (
        <>

          <img
            src={weatherData.icon}
            alt="Weather"
            className='weather-icon'
          />

          <p className='temperature'>
            {weatherData.temperature}°C
          </p>

          <p className='location'>
            {weatherData.location}
          </p>

          <div className='weather-data'>

            <div className='col'>

              <img src={Humidity} alt="Humidity" />

              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>

            </div>

            <div className='col'>

              <img src={Wind} alt="Wind" />

              <div>
                <p>{weatherData.windSpeed} km/h</p>
                <span>Wind Speed</span>
              </div>

            </div>

          </div>

        </>
      ) : null}

    </div>
  )
}

export default Weather