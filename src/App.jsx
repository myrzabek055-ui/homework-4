import { useEffect, useState } from "react";
import Search from "./components/Search/Search";
import Weather from "./components/Weather/Weather";
import { weatherData } from "./data";
import styles from "./App.module.scss";

function App() {
  const [city, setCity] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const searchWeather = () => {
    const cityName = city.trim();

    if (cityName === "") {
      setError("Введите название города");
      setSelectedCity("");
      return;
    }

    const foundCity = Object.keys(weatherData).find(
      (item) => item.toLowerCase() === cityName.toLowerCase()
    );

    if (foundCity) {
  setSelectedCity(foundCity);
  setError("");
  setCity("");
} else {
  setSelectedCity("");
  setError("Город не найден");
  setCity("");
}
  };

  useEffect(() => {
    if (selectedCity) {
      setWeather(weatherData[selectedCity]);
    } else {
      setWeather(null);
    }
  }, [selectedCity]);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Погода</h1>

        <p className={styles.text}>
          Введите название города
        </p>

        <Search
          city={city}
          setCity={setCity}
          searchWeather={searchWeather}
        />

        {error && <p className={styles.error}>{error}</p>}

        {weather && (
          <Weather
            city={selectedCity}
            weather={weather}
          />
        )}
      </div>
    </main>
  );
}

export default App;