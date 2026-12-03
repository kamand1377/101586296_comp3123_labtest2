import axios from 'axios';
import { from, map } from 'rxjs';

// Read the API key from the .env file
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Fetch weather for a city and return it as an Observable
export const getWeather = (city) =>
  from(
    axios.get(BASE_URL, {
      params: { q: city, appid: API_KEY, units: 'metric' },
    })
  ).pipe(
    // Keep only the data part of the response
    map((response) => response.data)
  );

// Build the icon URL from the icon code
export const getIconUrl = (icon) =>
  `https://openweathermap.org/img/wn/${icon}@4x.png`;