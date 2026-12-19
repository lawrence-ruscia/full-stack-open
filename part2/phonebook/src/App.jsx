import { useState, useEffect } from 'react';
import { Filter } from './components/Filter';
import { PersonForm } from './components/PersonForm';
import { Persons } from './components/Persons';
import axios from 'axios';
import personService from './services/personService';

const App = () => {
  const [persons, setPersons] = useState([]);

  const [newName, setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3001/persons').then((res) => {
      setPersons(res.data);
    });
  }, []);

  const filteredPersons = persons.filter((p) =>
    p.name.toLowerCase().startsWith(search.toLowerCase()),
  );

  const handleNameChange = (e) => {
    setNewName(e.target.value);
  };

  const handlePhoneChange = (e) => {
    setNewNumber(e.target.value);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const existingInfo = persons.find((p) => p.name === newName);

    // Path: New Info
    if (existingInfo === undefined || existingInfo === null) {
      const newPerson = { name: newName, number: newNumber };
      personService.addPerson(newPerson).then((person) => {
        setPersons([...persons, person]);
        console.log(`Added ${person.name}.`);

        setNewName('');
        setNewNumber('');
      });
    }

    // Path: Existing Info
    let confirmReplacePhone = false;
    if (existingInfo !== undefined) {
      confirmReplacePhone = confirm(
        `${existingInfo.name} is already added to the phonebook, replace the old number with the new one?`,
      );
    }

    if (confirmReplacePhone) {
      const updatedPersonInfo = { ...existingInfo, number: newNumber };
      personService
        .updatePerson(existingInfo.id, updatedPersonInfo)
        .then((updatedPerson) => {
          setPersons(persons.filter((p) => p.name !== existingInfo.name));
          setPersons((prev) => [...prev, updatedPerson]);
          console.log(`Updated ${updatedPerson.name}.`);

          setNewName('');
          setNewNumber('');
        })
        .catch((err) => {
          console.log(
            `Failed to update ${updatedPersonInfo.name}`,
            err.response?.data || err.message,
          );
        });
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleDelete = (name, id) => {
    const confirmDelete = window.confirm(`Delete ${name}?`);

    if (confirmDelete) {
      personService
        .deletePerson(id)
        .then((res) => {
          setPersons(persons.filter((p) => p.id !== id));
        })
        .catch((err) => {
          console.log(
            `Failed to delete ${name}`,
            err.response?.data || err.message,
          );
        });
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter search={search} onSearchChange={handleSearchChange} />

      <h2>Add new person</h2>
      <PersonForm
        onSubmit={handleFormSubmit}
        newName={newName}
        onNameChange={handleNameChange}
        newNumber={newNumber}
        onPhoneChange={handlePhoneChange}
      />

      <h3>Numbers</h3>
      <Persons persons={filteredPersons} onDelete={handleDelete} />
    </div>
  );
};

export default App;
