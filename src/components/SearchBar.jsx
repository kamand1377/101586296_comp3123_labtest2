import { useState } from 'react';

// Search form that sends the city name up to App
function SearchBar({ onSearch, loading }) {
  // Store what the user types
  const [city, setCity] = useState('');

  // Run the search when the form is submitted
  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() === '') return;
    onSearch(city.trim());
    setCity('');
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search for a city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}

export default SearchBar;