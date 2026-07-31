import styles from "./Search.module.scss";

function Search({ city, setCity, searchWeather }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    searchWeather();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="Введите город"
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />

      <button className={styles.button} type="submit">
        Найти
      </button>
    </form>
  );
}

export default Search;