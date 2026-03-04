import React, { useState } from "react"

function App() {

  const [city, setCity] = useState("")
  const [weather, setWeather] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const apiKey = import.meta.env.VITE_WEATHER_KEY
  const getWeather = async (e:React.FormEvent) => {
    e.preventDefault();

    if (!city) return

    setLoading(true)
    setError("")
    setWeather(null)

    try {

      const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

      const response = await fetch(url)
      const data = await response.json()

      if (data.cod !== 200) {
        setError(data.message)
        setLoading(false)
        return
      }

      setWeather(data)

    } catch {
      setError("Something went wrong")
    }

    setLoading(false)
  }

  // const handleKeyDown = (e:any) => {
  //   if (e.key === "Enter") {
  //     getWeather()
  //   }
  // }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-blue-200">

      <h1 className="text-3xl font-bold mb-6">
        Weather App
      </h1>

      <form className="" onSubmit={getWeather}>
        {/* Input */}
        <input
          className="p-2 rounded border"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        // onKeyDown={handleKeyDown}
        />

        {/* Button */}
        <button
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"

        >
          Search
        </button>
      </form>

      {/* Loading */}
      {loading && (
        <p className="mt-4 animate-pulse text-gray-700">
          Loading...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="text-red-500 mt-4">
          {error}
        </p>
      )}

      {/* Weather Result */}
      {weather && (

        <div className="mt-6 text-center bg-white p-6 rounded-xl shadow">

          <h2 className="text-2xl font-bold">
            {weather.name}
          </h2>

          {/* Weather Icon */}
          <img
            className="mx-auto"
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          />

          <p className="text-xl">
            {weather.main.temp} °C
          </p>

          <p className="capitalize">
            {weather.weather[0].description}
          </p>

        </div>

      )}

    </div>
  )
}

export default App