export const Total = ({ parts }) => {
  const totalExercises = parts
    .map((p) => p.exercises)
    .reduce((prev, cur) => prev + cur, 0);
  return <strong>Number of exercises {totalExercises}</strong>;
};
