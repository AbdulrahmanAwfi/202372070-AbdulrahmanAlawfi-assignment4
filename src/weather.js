const weatherDescriptions = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Fog",
  51: "Drizzle",
  53: "Drizzle",
  55: "Drizzle",
  61: "Rain",
  63: "Rain",
  65: "Heavy rain",
  80: "Rain showers",
  81: "Rain showers",
  82: "Heavy rain showers",
  95: "Thunderstorm",
};

export function getWeatherResponse() {
  const params = new URLSearchParams({
    latitude: "24.4686",
    longitude: "39.6142",
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
    temperature_unit: "celsius",
    wind_speed_unit: "kmh",
    timezone: "Asia/Riyadh",
  });

  return fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
}

export function describeWeather(current) {
  const description = weatherDescriptions[current.weather_code] ?? "Current conditions";
  return `${description}. ${current.temperature_2m} °C, ` +
    `feels like ${current.apparent_temperature} °C. ` +
    `Humidity: ${current.relative_humidity_2m}%. ` +
    `Wind: ${current.wind_speed_10m} km/h.`;
}
