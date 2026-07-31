import styles from "./Weather.module.scss";

function Weather({ city, weather }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.city}>{city}</h2>

      <div className={styles.icon}>{weather.icon}</div>

      <h3 className={styles.temp}>{weather.temp}°C</h3>

      <p className={styles.desc}>{weather.description}</p>
    </div>
  );
}

export default Weather;