export const Persons = ({ persons, onDelete }) => {
  return (
    <div>
      {persons.map((p) => (
        <div key={p.id}>
          <p>
            {p.name} - {p.number}
          </p>
          <button onClick={() => onDelete(p.name, p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};
