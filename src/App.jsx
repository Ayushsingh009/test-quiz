import { useState, useEffect } from 'react';
import QuizPage from './pages/QuizPage';
import ResultsPage from './pages/ResultsPage';
import questionsData from './data/questions.json';
import './styles.css';

function App() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);

  // Shuffle questions and take only 10
  useEffect(() => {
    const shuffled = [...questionsData].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 10));
  }, []);

  // Handle answer selection
  const handleAnswer = (selectedOption) => {
    const correctOption = questions[currentIndex].correctAnswer;
    setAnswers([
      ...answers,
      { questionIndex: currentIndex, selectedOption, correctOption },
    ]);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  // Restart quiz
  const handleRestart = () => {
    const reshuffled = [...questionsData].sort(() => Math.random() - 0.5);
    setQuestions(reshuffled.slice(0, 10));
    setAnswers([]);
    setCurrentIndex(0);
    setShowResults(false);
  };

  if (!questions.length) return <p>Loading...</p>;

  return (
    <div className="app">
      {!showResults ? (
        <QuizPage
          question={questions[currentIndex]}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          handleAnswer={handleAnswer}
        />
      ) : (
        <ResultsPage answers={answers} handleRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;
