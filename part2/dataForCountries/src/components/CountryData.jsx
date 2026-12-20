export const CountryData = ({ countryData, weatherData }) => {
  const { name, capital, area, flag, languages } = countryData;

  return (
    <div>
      <div>
        <h1>{name}</h1>
        <p>Capital {capital}</p>
        <p>Area {area}</p>
        <h2>Languages</h2>
        <ul>
          {languages.map((lang) => (
            <li key={lang}>{lang}</li>
          ))}
        </ul>
        <img src={flag} alt='' />
      </div>
      {weatherData && (
        <div>
          <h2>Weather in {name}</h2>
          <p>Temperature {weatherData.temp} Celsius</p>
          <img
            src={`https://openweathermap.org/payload/api/media/file/${weatherData.icon}.png`}
            alt=''
          />
          <p>Wind {weatherData.wind} m/s</p>
        </div>
      )}
    </div>
  );
};
