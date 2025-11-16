import React, { useState, useEffect, useRef } from "react";

const API_KEY = "YOUR_API_KEY_HERE"; // 🔁 Replace this with your OpenWeatherMap API key

function App() {
  const [city, setCity] = useState("London");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef();

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const res1 = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const res2 = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`
      );

      if (!res1.ok || !res2.ok) throw new Error("City not found");

      const data1 = await res1.json();
      const data2 = await res2.json();

      const filteredForecast = data2.list.filter((_, idx) => idx % 8 === 0);

      setWeather(data1);
      setForecast(filteredForecast);
      setCity(cityName);
    } catch (err) {
      setError(err.message || "Failed to fetch weather data.");
    }
    setLoading(false);
  };

  const handleSearch = () => {
    const value = inputRef.current.value.trim();
    if (value) {
      fetchWeather(value);
      inputRef.current.value = "";
    }
  };

  return (
    <div className="container">
      <style>{`
        .container {
          font-family: Arial, sans-serif;
          padding: 2rem;
          background: linear-gradient(to right, #83a4d4, #b6fbff);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .search-bar {
          display: flex;
          margin-bottom: 2rem;
          gap: 0.5rem;
        }

        .search-bar input {
          padding: 0.6rem;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 1rem;
          width: 250px;
        }

        .search-bar button {
          padding: 0.6rem 1rem;
          background: #007bff;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }

        .card {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          text-align: center;
          width: 300px;
          margin-bottom: 2rem;
        }

        .forecast {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .forecast-day {
          background: white;
          padding: 1rem;
          border-radius: 10px;
          width: 120px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }

        .error {
          color: red;
          font-weight: bold;
        }

        .spinner {
          font-size: 1.2rem;
          margin-top: 1rem;
        }

        @media (max-width: 500px) {
          .card, .forecast-day {
            width: 90%;
          }

          .search-bar input {
            width: 150px;
          }
        }
      `}</style>

      <h2>🌤️ Live Weather App</h2>

      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder="Enter city..." />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <div className="spinner">Loading weather data...</div>}

      {error && <div className="error">⚠️ {error}</div>}

      {weather && !loading && !error && (
        <div className="card">
          <h3>{weather.name}</h3>
          <p>{weather.weather[0].description}</p>
          <p>🌡 Temp: {weather.main.temp}°C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
        </div>
      )}

      {forecast.length > 0 && !loading && !error && (
        <>
          <h3>5-Day Forecast</h3>
          <div className="forecast">
            {forecast.map((day, idx) => (
              <div key={idx} className="forecast-day">
                <p>{new Date(day.dt_txt).toLocaleDateString()}</p>
                <p>{day.weather[0].main}</p>
                <p>🌡 {day.main.temp}°C</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
