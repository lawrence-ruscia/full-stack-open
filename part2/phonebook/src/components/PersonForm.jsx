export const PersonForm = ({
  onSubmit,
  newName,
  onNameChange,
  newPhoneNumber,
  onPhoneChange,
}) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        name: <input value={newName} onChange={onNameChange} />
      </div>
      <div>
        number: <input value={newPhoneNumber} onChange={onPhoneChange} />
      </div>
      <div>
        <button type='submit'>add</button>
      </div>
    </form>
  );
};
