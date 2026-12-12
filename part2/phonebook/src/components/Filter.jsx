export const Filter = ({ search, onSearchChange }) => {
  return (
    <div>
      Search by name:
      <input type='text' value={search} onChange={onSearchChange} />
    </div>
  );
};
