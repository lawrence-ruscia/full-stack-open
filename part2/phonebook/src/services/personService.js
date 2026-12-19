import rawAxios from 'axios';

const baseURL = 'http://localhost:3001';
const axios = rawAxios.create({ baseURL });

const addPerson = (person) => {
  return axios.post('/persons', person).then((res) => res.data);
};

const deletePerson = (id) => {
  return axios.delete(`/persons/${id}`);
};

const updatePerson = (id, newPerson) => {
  return axios.put(`/persons/${id}`, newPerson).then((res) => res.data);
};
export default { addPerson, deletePerson, updatePerson };
