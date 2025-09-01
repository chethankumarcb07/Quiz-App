// === dataContext.js ===
import { createContext, useState, useEffect } from "react";

const DataContext = createContext({});

export const DataProvider = ({ children }) => {
  const [quizs, setQuizs] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [marks, setMarks] = useState(0);

  const [showStart, setShowStart] = useState(true);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const QUESTIONS_PER_PAGE = 1;

  useEffect(() => {
    fetch('quiz.json')
      .then(res => res.json())
      .then(data => setQuizs(data));
  }, []);

  const totalPages = Math.ceil(quizs.length / QUESTIONS_PER_PAGE);
  const currentPage = Math.floor(questionIndex / QUESTIONS_PER_PAGE);
  const currentQuestion = quizs[questionIndex];

  const startQuiz = () => {
    setShowStart(false);
    setShowQuiz(true);
  };

  const checkAnswer = (event, selected) => {
    if (!selectedAnswer) {
      setCorrectAnswer(currentQuestion.answer);
      setSelectedAnswer(selected);

      if (selected === currentQuestion.answer) {
        event.target.classList.add('bg-success');
        setMarks(prev => prev + 5);
      } else {
        event.target.classList.add('bg-danger');
      }
    }
  };

  const nextQuestion = () => {
    setCorrectAnswer('');
    setSelectedAnswer('');
    const wrongBtn = document.querySelector('button.bg-danger');
    wrongBtn?.classList.remove('bg-danger');
    const rightBtn = document.querySelector('button.bg-success');
    rightBtn?.classList.remove('bg-success');
    setQuestionIndex(prev => prev + 1);
  };

  const prevQuestion = () => {
    setCorrectAnswer('');
    setSelectedAnswer('');
    const wrongBtn = document.querySelector('button.bg-danger');
    wrongBtn?.classList.remove('bg-danger');
    const rightBtn = document.querySelector('button.bg-success');
    rightBtn?.classList.remove('bg-success');
    setQuestionIndex(prev => Math.max(prev - 1, 0));
  };

  const showTheResult = () => {
    setShowResult(true);
    setShowStart(false);
    setShowQuiz(false);
  };

  const startOver = () => {
    setShowStart(false);
    setShowResult(false);
    setShowQuiz(true);
    setCorrectAnswer('');
    setSelectedAnswer('');
    setQuestionIndex(0);
    setMarks(0);
    const wrongBtn = document.querySelector('button.bg-danger');
    wrongBtn?.classList.remove('bg-danger');
    const rightBtn = document.querySelector('button.bg-success');
    rightBtn?.classList.remove('bg-success');
  };

  return (
    <DataContext.Provider value={{
      startQuiz, showStart, showQuiz, question: currentQuestion, quizs,
      checkAnswer, correctAnswer, selectedAnswer, questionIndex, nextQuestion,
      prevQuestion, showTheResult, showResult, marks, startOver,
      totalPages, currentPage
    }}>
      {children}
    </DataContext.Provider>
  );
};

export default DataContext;