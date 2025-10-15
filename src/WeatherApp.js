import React, { useState } from 'react';
import axios from 'axios';

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    const apiKey = 'YOUR_API_KEY'; // Replace with your OpenWeatherMap API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const response = await axios.get(url);
      const data = response.data;
      setWeather({
        temp: data.main.temp,
        condition: data.weather[0].main,
        precipitation: data.rain ? data.rain['1h'] || data.rain['3h'] : '0',
      });
    } catch (error) {
      alert('City not found');
      setWeather(null);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Weather App</h2>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
      />
      <button onClick={fetchWeather}>Get Weather</button>

      {weather && (
        <div style={{ marginTop: '20px' }}>
          <p>🌡️ Temperature: {weather.temp}°C</p>
          <p>🌥️ Condition: {weather.condition}</p>
          <p>🌧️ Precipitation: {weather.precipitation} mm</p>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
