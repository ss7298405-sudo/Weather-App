import { useState } from 'react';
import { Search, MapPin, Droplets, Wind, Thermometer, CloudSun, Sun, Cloud, CloudRain, CloudSnow, CloudLightning, CloudFog } from 'lucide-react';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function weatherIcon(condition) {
  const value = condition?.toLowerCase() || '';
  if (value.includes('thunder')) return CloudLightning;
  if (value.includes('rain') || value.includes('drizzle')) return CloudRain;
  if (value.includes('snow')) return CloudSnow;
  if (value.includes('mist') || value.includes('fog') || value.includes('haze')) return CloudFog;
  if (value.includes('cloud')) return Cloud;
  if (value.includes('clear')) return Sun;
  return CloudSun;
}

function getSeason(countryCode) {
  const month = new Date().getMonth() + 1;
  const southern = ['AU', 'NZ', 'ZA', 'AR', 'CL', 'BR'].includes(countryCode);
  if (southern) {
    if ([12, 1, 2].includes(month)) return 'Summer';
    if ([3, 4, 5].includes(month)) return 'Autumn';
    if ([6, 7, 8].includes(month)) return 'Winter';
    return 'Spring';
  }
  if ([12, 1, 2].includes(month)) return 'Winter';
  if ([3, 4, 5].includes(month)) return 'Spring';
  if ([6, 7, 8].includes(month)) return 'Summer';
  return 'Autumn';
}

function backgroundFor(condition) {
  const value = condition?.toLowerCase() || '';
  if (value.includes('rain') || value.includes('drizzle') || value.includes('thunder')) return 'rainy';
  if (value.includes('snow')) return 'snowy';
  if (value.includes('cloud') || value.includes('mist') || value.includes('fog') || value.includes('haze')) return 'cloudy';
  return 'sunny';
}

export default function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function getWeather(event) {
    event.preventDefault();
    const searchCity = city.trim();
    if (!searchCity) {
      setError('Please enter a city or country name.');
      return;
    }
    if (!API_KEY) {
      setError('API key is missing. Add VITE_OPENWEATHER_API_KEY to your .env file.');
      return;
    }
    setLoading(true);
    setError('');
    setWeather(null);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(searchCity)}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to fetch weather. Please try another location.');
      setWeather(data);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const condition = weather?.weather?.[0]?.main || '';
  const WeatherIcon = weatherIcon(condition);

  return (
    <main className={`app-shell ${weather ? backgroundFor(condition) : 'sunny'}`}>
      <section className="weather-panel">
        <div className="eyebrow"><CloudSun size={18} /> LIVE WEATHER</div>
        <h1>Weather App</h1>
        <p className="subtitle">Discover the weather anywhere in the world.</p>
        <form className="search-form" onSubmit={getWeather}>
          <label className="sr-only" htmlFor="city">City or country</label>
          <input id="city" value={city} onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city or country (e.g. Agartala)" />
          <button type="submit" disabled={loading}>
            <Search size={17} /> {loading ? 'Searching...' : 'Get Weather'}
          </button>
        </form>
        {error && <p className="error-message" role="alert">{error}</p>}
        {weather && (
          <article className="weather-card">
            <div className="location-line"><MapPin size={17} /> {weather.name}, {weather.sys.country}</div>
            <div className="weather-main">
              <div>
                <p className="condition">{weather.weather[0].description}</p>
                <div className="temperature">{Math.round(weather.main.temp)}<span>°C</span></div>
                <p className="feels-like">Feels like {Math.round(weather.main.feels_like)}°C</p>
              </div>
              <WeatherIcon className="large-weather-icon" strokeWidth={1.5} />
            </div>
            <div className="weather-details">
              <div className="detail"><Droplets /><span>Humidity</span><strong>{weather.main.humidity}%</strong></div>
              <div className="detail"><Wind /><span>Wind</span><strong>{weather.wind.speed} m/s</strong></div>
              <div className="detail"><Thermometer /><span>Pressure</span><strong>{weather.main.pressure} hPa</strong></div>
            </div>
            <div className="season-note">Season in this region: <strong>{getSeason(weather.sys.country)}</strong></div>
          </article>
        )}
        {!weather && !error && (
          <div className="empty-state">
            <div className="sun-orbit"><Sun size={42} /></div>
            <p>Type a location above to see its current weather.</p>
          </div>
        )}
        <footer>Weather data provided by OpenWeather</footer>
      </section>
    </main>
  );
}