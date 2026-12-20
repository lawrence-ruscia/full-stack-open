import rawAxios from 'axios';
const baseURL = 'https://api.openweathermap.org/data/2.5';
const axios = rawAxios.create({ baseURL });
const appid = import.meta.env.VITE_API_KEY;
const iconURL = ' https://openweathermap.org/payload/api/media';
const units = 'metric';

const getCurrentWeather = (lat, lon) => {
  return axios
    .get('/weather', {
      params: {
        lat,
        lon,
        appid,
        units,
      },
    })
    .then((res) => {
      return {
        temp: res.data.main.temp,
        icon: res.data.weather && res.data.weather[0].icon,
        wind: res.data.wind.speed,
      };
    });
};

export default { getCurrentWeather };
