import { useEffect, useMemo, useState } from 'react';
import { Subject, of, switchMap, map, catchError, tap } from 'rxjs';
import { getWeather } from './services/weatherService';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import './App.css';

function App() {
  // State for the data and the UI
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // RxJS Subject that receives each search
  const search$ = useMemo(() => new Subject(), []);

  // Set up the search stream once when the app loads
  useEffect(() => {
    const subscription = search$
      .pipe(
        // Show loading and clear old errors
        tap(() => {
          setLoading(true);
          setError('');
        }),
        // Cancel the old request if a new search starts
        switchMap((city) =>
          getWeather(city).pipe(
            map((data) => ({ data })),
            // Turn errors into a message so the stream keeps working
            catchError((err) =>
              of({
                error:
                  err.response?.status === 404
                    ? `City "${city}" not found.`
                    : 'Could not load weather. Please try again.',
              })
            )
          )
        )
      )
      .subscribe((result) => {
        setLoading(false);
        if (result.error) setError(result.error);
        else setWeather(result.data);
      });

    // Load Toronto by default
    search$.next('Toronto');

    // Stop listening when the app closes
    return () => subscription.unsubscribe();
  }, [search$]);

  // Send a new city into the stream
  const handleSearch = (city) => search$.next(city);

  // Pick a theme from the weather condition
  const condition = weather ? weather.weather[0].main.toLowerCase() : 'default';
  // Icons ending in "n" mean night
  const isNight = weather ? weather.weather[0].icon.endsWith('n') : false;

    return (
    <div className={`app theme-${condition} ${isNight ? 'night' : ''}`}>
      <main className="container">
        <header className="header">
          <h1 className="title">
            Weather<span>Now</span>
          </h1>
          <p className="subtitle">Live conditions for any city</p>
        </header>

        <SearchBar onSearch={handleSearch} loading={loading} />

        {error && <p className="error">{error}</p>}
        {loading && !weather && <p className="status">Loading...</p>}

        {weather && (
          <div className="weather-content">
            <WeatherCard weather={weather} />
            <WeatherDetails weather={weather} />
          </div>
        )}
      </main>

      <footer className="footer">Weather data from OpenWeatherMap</footer>
    </div>
  );
}

export default App;