import { useState } from 'react';
import { Filter } from './components/Filter';
import { PersonForm } from './components/PersonForm';
import { Persons } from './components/Persons';

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', phoneNumber: '040-123456' },
    { name: 'Ada Lovelace', phoneNumber: '39-44-5323523' },
    { name: 'Dan Abramov', phoneNumber: '12-43-234345' },
    { name: 'Mary Poppendieck', phoneNumber: '39-23-6423122' },
  ]);

  const [newName, setNewName] = useState('');
  const [newPhoneNumber, setNewPhoneNumber] = useState('');
  const [search, setSearch] = useState('');

  const filteredPersons = persons.filter((p) =>
    p.name.toLowerCase().startsWith(search.toLowerCase()),
  );

  const handleNameChange = (e) => {
    setNewName(e.target.value);
  };

  const handlePhoneChange = (e) => {
    setNewPhoneNumber(e.target.value);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    // handle name dupp
    if (persons.some((p) => p.name == newName)) {
      alert(`${newName} is already added to the phonebook`);
      return;
    }

    setPersons([...persons, { name: newName, phoneNumber: newPhoneNumber }]);

    setNewName('');
    setNewPhoneNumber('');
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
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
        newPhoneNumber={newPhoneNumber}
        onPhoneChange={handlePhoneChange}
      />

      <h3>Numbers</h3>
      <Persons persons={filteredPersons} />
    </div>
  );
};

export default App;
