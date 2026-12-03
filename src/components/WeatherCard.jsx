import { getIconUrl } from '../services/weatherService';
import { formatDay, formatDate } from '../utils/formatters';

// Large hero section with location, temperature, and icon
function WeatherCard({ weather }) {
  // Pull out the fields we need
  const { name, sys, main, weather: conditions, dt, timezone } = weather;
  const condition = conditions[0];

  return (
    <section className="hero">
      <div className="hero-info">
        <p className="hero-location">
          {name}, {sys.country}
        </p>
        <p className="hero-date">
          {formatDay(dt, timezone)} · {formatDate(dt, timezone)}
        </p>
        <p className="hero-temp">{Math.round(main.temp)}°</p>
        <p className="hero-desc">{condition.description}</p>
        <p className="hero-range">
          H: {Math.round(main.temp_max)}° · L: {Math.round(main.temp_min)}°
        </p>
      </div>

      <img
        className="hero-icon"
        src={getIconUrl(condition.icon)}
        alt={condition.description}
      />
    </section>
  );
}

export default WeatherCard;