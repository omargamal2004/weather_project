'use client'

import { useState } from 'react'

export default function Page() {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState< any>(null)
  const [error, setError] = useState("")

  const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY

  const getWeather = async () => {
    if (!city) return
    try {
      setError("")
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=eng`
      )
      const data = await res.json()

      if (data.cod === "404") {
        setError("  city not found ❌ ")
        setWeather(null)
      } else {
        setWeather(data)
      }
    } catch (error) {
      setError("⚠️ حصل خطأ في الاتصال")
      setWeather(null)
    }
  }

  return (
    <main className="relative flex items-center justify-center min-h-screen">
      
      
  
        <img src="/Wallpapers of stunning nature and charming خلفيات طبيعة خلابة وساحرة (38).jpg" alt="bg"
        
        className='absolute top-0 left-0 w-full h-full object-cover'
        
        />

      
      <div className="p-6 rounded-lg shadow-md w-[400px] text-center bg-white/70 backdrop-blur-md">
        
        <h1 className="text-2xl font-bold mb-6 text-blue-900">Weather App 🌤️</h1>

        
        <div className="flex gap-2 mb-6">
          <input
            type="search"
            placeholder=" search city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 border rounded-2xl p-2 text-red-900 text-lg"
          />
          <button
            onClick={getWeather}
            className="bg-blue-500 text-white px-4 py-2 rounded-2xl text-lg cursor-pointer hover:bg-blue-600"
          >
            Search
          </button>
        </div>

        
        {error && <p className="text-red-500 mb-4">{error}</p>}

        
        {weather && (
          <div className="w-full bg-blue-500 mt-4 rounded-2xl flex flex-col justify-center items-center gap-3 p-4">
            <h1 className="text-xl font-bold text-blue-800">
              {weather.name}, {weather.sys?.country}
            </h1>
            <h2 className="text-3xl font-bold">{weather.main?.temp}°C</h2>
            <h2 className="text-lg capitalize">{weather.weather?.[0]?.description}</h2>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather?.[0]?.icon}@2x.png`}
              alt="weather icon"
            />
          </div>
        )}
      </div>
    </main>
  )
}
