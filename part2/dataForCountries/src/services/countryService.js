import rawAxios from 'axios';
const baseURL = 'https://studies.cs.helsinki.fi/restcountries';
const axios = rawAxios.create({ baseURL });

const getAllCountries = () => {
  return axios.get('/api/all').then((res) => {
    const data = res.data.map((d) => {
      return {
        id: crypto.randomUUID(),
        name: d.name.common,
        capital: d.capital && d.capital[0],
        area: d.area,
        languages: d.languages && Object.values(d.languages),
        flag: d.flags.png,
        latlng: d.latlng,
      };
    });

    return data;
  });
};

export default {
  getAllCountries,
};
