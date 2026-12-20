import { useState, useEffect } from 'react';
import { CountryData } from './CountryData';
import weatherService from '../services/weatherService';

export const CountryCatalog = ({ data }) => {
  const [showCountryId, setShowCountryId] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const selectedCountry = data.find((country) => country.id === showCountryId);

  useEffect(() => {
    if (data.length === 1 || selectedCountry) {
      const [lat, lon] =
        data.length === 1 ? data[0].latlng : selectedCountry.latlng;
      weatherService
        .getCurrentWeather(lat, lon)
        .then((data) => {
          console.log('Weather data', data);

          setWeatherData(data);
        })
        .catch((err) => {
          console.log(
            'Error fetching weather data: ',
            err.response?.data || err.message,
          );
        });
    }
  }, [showCountryId]);

  if (data.length === 1) {
    return <CountryData countryData={data[0]} weatherData={weatherData} />;
  }

  if (data.length > 10) {
    return <p>Too many matches, specify another filter</p>;
  }

  const handleShow = (id) => {
    setShowCountryId(id);
  };

  return (
    <div>
      {data.map((country) => (
        <div key={country.id}>
          <p>
            {country.name}
            <button onClick={() => handleShow(country.id)}>Show</button>
          </p>
        </div>
      ))}
      <div>
        {selectedCountry && (
          <CountryData
            countryData={selectedCountry}
            weatherData={weatherData}
          />
        )}
      </div>
    </div>
  );
};

//  name: d.name.common,
//         capital: d.capital[0],
//         area: d.area,
//         languages: d.languages,
//         flag: d.flags.png,
