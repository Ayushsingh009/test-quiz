import Question from '../components/Question';
import Option from '../components/Option';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import { useState } from 'react';

export default function QuizPage({ question, questionNumber, totalQuestions, handleAnswer }) {
  const [selected, setSelected] = useState('');

  const handleClick = (option) => {
    setSelected(option);
  };

  const handleNext = () => {
    handleAnswer(selected);
    setSelected('');
  };

  return (
    <div>
      <h1>Quiz App</h1>
      <ProgressBar current={questionNumber} total={totalQuestions} />
      <p>Question {questionNumber} of {totalQuestions}</p>
      <Question question={question.question} />
      {question.options.map((opt, idx) => (
        <Option key={idx} option={opt} handleClick={handleClick} selected={selected} />
      ))}
      <Button text={questionNumber === totalQuestions ? 'Submit' : 'Next'} onClick={handleNext} disabled={!selected} />
    </div>
  );
}
