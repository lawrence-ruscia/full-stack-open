export const Persons = ({ persons }) => {
  return (
    <div>
      {persons.map((p) => (
        <p key={p.name}>
          {p.name} - {p.phoneNumber}
        </p>
      ))}
    </div>
  );
};
