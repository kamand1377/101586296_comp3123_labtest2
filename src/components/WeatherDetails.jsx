import { formatTime } from '../utils/formatters';

// Panel listing the extra weather details
function WeatherDetails({ weather }) {
  const { main, wind, visibility, clouds, sys, timezone } = weather;

  // Each row has a label and a value
  const details = [
    { label: 'Feels Like', value: `${Math.round(main.feels_like)}°C` },
    { label: 'Min Temp', value: `${Math.round(main.temp_min)}°C` },
    { label: 'Max Temp', value: `${Math.round(main.temp_max)}°C` },
    { label: 'Humidity', value: `${main.humidity}%` },
    { label: 'Pressure', value: `${main.pressure} hPa` },
    // Convert wind from m/s to km/h
    { label: 'Wind', value: `${Math.round(wind.speed * 3.6)} km/h` },
    // Convert visibility from metres to km
    { label: 'Visibility', value: `${(visibility / 1000).toFixed(1)} km` },
    { label: 'Cloudiness', value: `${clouds.all}%` },
    { label: 'Sunrise', value: formatTime(sys.sunrise, timezone) },
    { label: 'Sunset', value: formatTime(sys.sunset, timezone) },
  ];

  return (
    <section className="weather-details">
      <h3>Today's Details</h3>
      <ul>
        {details.map((item) => (
          <li key={item.label}>
            <span className="label">{item.label}</span>
            <span className="value">{item.value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default WeatherDetails;