import { useState } from 'react';

const Statistics = ({
  good,
  neutral,
  bad,
  all,
  average,
  positivePercentage,
}) => {
  if (all === 0) {
    return <div>No feedback given</div>;
  }

  return (
    <div>
      <h1>statistics</h1>
      <table>
        <tbody>
          <StatisticLine title={'good'} value={good} />
          <StatisticLine title={'neutral'} value={neutral} />
          <StatisticLine title={'bad'} value={bad} />
          <StatisticLine title={'all'} value={all} />
          <StatisticLine title={'average'} value={average} />
          <StatisticLine title={'positive'} value={`${positivePercentage}%`} />
        </tbody>
      </table>
    </div>
  );
};

const StatisticLine = ({ title, value }) => {
  return (
    <tr>
      <td>{title}</td>
      <td>{value}</td>
    </tr>
  );
};

const Button = ({ text, onClick }) => {
  return <button onClick={onClick}>{text}</button>;
};

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const all = good + neutral + bad;
  const average = (good - bad) / (good + neutral + bad);
  const positivePercentage = (good / all) * 100;
  return (
    <div>
      <div>
        <h1>give feedback</h1>
        <Button text={'good'} onClick={() => setGood((prev) => prev + 1)} />
        <Button
          text={'neutral'}
          onClick={() => setNeutral((prev) => prev + 1)}
        />
        <Button text={'bad'} onClick={() => setBad((prev) => prev + 1)} />
      </div>
      <Statistics
        good={good}
        neutral={neutral}
        bad={bad}
        all={all}
        average={average}
        positivePercentage={positivePercentage}
      />
    </div>
  );
};

export default App;
