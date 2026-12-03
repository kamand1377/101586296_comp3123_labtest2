// Shift a Unix time by the city's offset
const toLocalDate = (unix, offset) => new Date((unix + offset) * 1000);

// Example: "Thursday"
export const formatDay = (unix, offset) =>
  toLocalDate(unix, offset).toLocaleDateString('en-US', {
    weekday: 'long',
    timeZone: 'UTC',
  });

// Example: "Dec 3, 2026"
export const formatDate = (unix, offset) =>
  toLocalDate(unix, offset).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

// Example: "7:24 AM"
export const formatTime = (unix, offset) =>
  toLocalDate(unix, offset).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
  });