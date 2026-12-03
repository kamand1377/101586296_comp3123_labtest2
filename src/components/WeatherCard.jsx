import { getIconUrl } from '../services/weatherService';
import { formatDay, formatDate } from '../utils/formatters';

// Main card with day, location, icon, and temperature
function WeatherCard({ weather }) {
  // Pull out the fields we need
  const { name, sys, main, weather: conditions, dt, timezone } = weather;
  const condition = conditions[0];

  return (
    <section className="weather-card">
      <div>
        <h2 className="day">{formatDay(dt, timezone)}</h2>
        <p className="date">{formatDate(dt, timezone)}</p>
        <p className="location">
          {name}, {sys.country}
        </p>
      </div>

      <img
        className="weather-icon"
        src={getIconUrl(condition.icon)}
        alt={condition.description}
      />

      <div>
        <p className="temp">{Math.round(main.temp)}°C</p>
        <p className="description">{condition.description}</p>
      </div>
    </section>
  );
}

export default WeatherCard;