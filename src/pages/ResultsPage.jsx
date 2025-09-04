import Button from '../components/Button';

export default function ResultsPage({ answers, handleRestart }) {
  const score = answers.filter(a => a.selectedOption === a.correctOption).length;

  return (
    <div>
      <h1>Results</h1>
      <p>You scored {score} / {answers.length}</p>

      <div className="summary">
        {answers.map((a, idx) => (
          <p key={idx} className={a.selectedOption === a.correctOption ? 'correct' : 'incorrect'}>
            Q{idx + 1}: Your answer: {a.selectedOption} | Correct: {a.correctOption}
          </p>
        ))}
      </div>

      <Button text="Restart Quiz" onClick={handleRestart} />
    </div>
  );
}
