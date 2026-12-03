import { formatTime } from '../utils/formatters';

// Grid of highlight tiles with icons
function WeatherDetails({ weather }) {
  const { main, wind, visibility, clouds, sys, timezone } = weather;

  // Each tile has an icon, a label, and a value
  const details = [
    { icon: '🌡️', label: 'Feels Like', value: `${Math.round(main.feels_like)}°C` },
    { icon: '💧', label: 'Humidity', value: `${main.humidity}%` },
    // Convert wind from m/s to km/h
    { icon: '🌬️', label: 'Wind', value: `${Math.round(wind.speed * 3.6)} km/h` },
    { icon: '⏲️', label: 'Pressure', value: `${main.pressure} hPa` },
    // Convert visibility from metres to km
    { icon: '👁️', label: 'Visibility', value: `${(visibility / 1000).toFixed(1)} km` },
    { icon: '☁️', label: 'Cloudiness', value: `${clouds.all}%` },
    { icon: '🌅', label: 'Sunrise', value: formatTime(sys.sunrise, timezone) },
    { icon: '🌇', label: 'Sunset', value: formatTime(sys.sunset, timezone) },
  ];

  return (
    <section className="details">
      <h3 className="section-title">Today's Highlights</h3>
      <div className="details-grid">
        {details.map((item) => (
          <div className="tile" key={item.label}>
            <span className="tile-icon" aria-hidden="true">
              {item.icon}
            </span>
            <p className="tile-label">{item.label}</p>
            <p className="tile-value">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WeatherDetails;