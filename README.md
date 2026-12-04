# Weather App

A responsive React weather application that displays current weather information for a searched city using the OpenWeather Current Weather API.

## Features
- Search for a city or country
- Current temperature and feels-like temperature
- Weather condition and dynamic weather icon
- Humidity, wind speed, and atmospheric pressure
- Weather-based background themes (clear, cloudy, rainy, snowy)
- Simple hemisphere-aware seasonal label
- Loading and error states
- Responsive layout for mobile and desktop

## Tech stack
- React, Vite, JavaScript, CSS
- OpenWeather API
- Lucide React icons

## Run locally
1. Install Node.js.
2. Clone this repository:
   ```bash
   git clone https://github.com/ss7298405-sudo/Weather-App.git
   cd Weather-App
   ```
3. Install dependencies: `npm install`
4. Copy `.env.example` to `.env`.
5. Get an API key from https://openweathermap.org/api and add it to `.env`:
   ```env
   VITE_OPENWEATHER_API_KEY=your_actual_api_key
   ```
6. Start the app: `npm run dev`

## Production build
```bash
npm run build
npm run preview
```

## API key safety
The real API key is intentionally not included in this repository. Never commit your key. If it has appeared in a screenshot or public post, revoke/regenerate it in your OpenWeather account and use the replacement in your local `.env` file.