export const PersonForm = ({
  onSubmit,
  newName,
  onNameChange,
  newNumber,
  onPhoneChange,
}) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        name: <input value={newName} onChange={onNameChange} />
      </div>
      <div>
        number: <input value={newNumber} onChange={onPhoneChange} />
      </div>
      <div>
        <button type='submit'>add</button>
      </div>
    </form>
  );
};
