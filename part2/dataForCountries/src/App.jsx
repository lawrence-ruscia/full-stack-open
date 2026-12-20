import { useEffect, useState } from 'react';
import { CountryCatalog } from './components/CountryCatalog';
import countryService from './services/countryService';

export const App = () => {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    countryService
      .getAllCountries()
      .then((data) => {
        console.log('Fetched: ', data);
        console.log(
          'Names: ',
          data.map((d) => d.name),
        );

        const filteredSearch = data.filter((c) =>
          c.name.toLowerCase().startsWith(search.toLowerCase()),
        );
        setCountries(filteredSearch);
        console.log('Filtered: ', filteredSearch);
      })
      .catch((err) => {
        console.log('Error fetching data', err.response?.data || err.message);
      });
  }, [search]);

  const handleSearchChange = (e) => {
    const value = e.target.value;

    setSearch(value);
  };

  return (
    <div>
      <div>
        <p>find countries</p>
        <input type='text' onChange={handleSearchChange} value={search} />
      </div>

      <CountryCatalog data={countries} />
    </div>
  );
};
