import { useState } from "react";
import { getWeather } from "../services/weatherService";
import WeatherCard from "../components/weatherCard";

export default function DashBoard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchWeather = async () => {
    if (!city) return;

    try {
      setLoading(true);
      setError("");
      const data = await getWeather(city);
      setWeather(data);
    } catch (err) {
      setError("City not found");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Weather Dashboard</h1>
      <div>
        <input
          placeholder="Enter City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={searchWeather}>Search</button>
      </div>

    {loading && <p>Loading...</p>}
    {error && <p>{error}</p>}

    <WeatherCard weather = {weather} />
    </div>
  );
}
