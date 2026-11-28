
import React, { useEffect, useState } from "react";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
  RotateCcw,
  Trophy,
  Send,
  AlertCircle,
} from "lucide-react";
import "./QuizEngine.css";

const questions = [
  {
    id: 1,
    type: "mcq",
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language",
    ],
    answer: "Hyper Text Markup Language",
    explanation:
      "HTML stands for Hyper Text Markup Language. It is used to structure content on web pages.",
  },
  {
    id: 2,
    type: "multiple",
    question: "Which of the following are JavaScript data types?",
    options: ["String", "Boolean", "CSS", "Number"],
    answer: ["String", "Boolean", "Number"],
    explanation:
      "String, Boolean, and Number are JavaScript data types. CSS is a stylesheet language.",
  },
  {
    id: 3,
    type: "mcq",
    question: "Which React hook is used to manage component state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: "useState",
    explanation:
      "The useState hook lets a React component store and update state.",
  },
  {
    id: 4,
    type: "multiple",
    question: "Which of these are commonly used in frontend development?",
    options: ["React", "HTML", "MongoDB", "CSS"],
    answer: ["React", "HTML", "CSS"],
    explanation:
      "React, HTML, and CSS are commonly used to build frontend interfaces. MongoDB is a database.",
  },
  {
    id: 5,
    type: "mcq",
    question: "Which symbol is commonly used to select an element by ID in CSS?",
    options: [".", "#", "*", "&"],
    answer: "#",
    explanation:
      "The # symbol is used to select an HTML element by its ID in CSS.",
  },
];

const QUIZ_DURATION = 5 * 60;

function QuizEngine() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) return;

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => Math.max(0, previousTime - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [submitted]);

  useEffect(() => {
    if (timeLeft === 0 && !submitted) {
      setSubmitted(true);
    }
  }, [timeLeft, submitted]);

  const question = questions[currentQuestion];
  const currentAnswer = answers[question.id];

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  const handleSingleAnswer = (option) => {
    if (submitted) return;

    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [question.id]: option,
    }));
  };

  const handleMultipleAnswer = (option) => {
    if (submitted) return;

    setAnswers((previousAnswers) => {
      const selectedOptions = previousAnswers[question.id] || [];

      const updatedOptions = selectedOptions.includes(option)
        ? selectedOptions.filter((item) => item !== option)
        : [...selectedOptions, option];

      return {
        ...previousAnswers,
        [question.id]: updatedOptions,
      };
    });
  };

  const isCorrect = (item) => {
    const userAnswer = answers[item.id];

    if (item.type === "mcq") {
      return userAnswer === item.answer;
    }

    if (!Array.isArray(userAnswer)) return false;

    return (
      userAnswer.length === item.answer.length &&
      item.answer.every((option) => userAnswer.includes(option))
    );
  };

  const score = questions.filter((item) => isCorrect(item)).length;
  const answeredCount = questions.filter((item) => {
    const answer = answers[item.id];
    return Array.isArray(answer) ? answer.length > 0 : Boolean(answer);
  }).length;

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setTimeLeft(QUIZ_DURATION);
    setSubmitted(false);
  };

  if (submitted) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="quiz-page">
        <div className="quiz-results">
          <div className="quiz-trophy">
            <Trophy size={38} />
          </div>

          <h2>Quiz Completed!</h2>
          <p className="quiz-results-subtitle">
            Here is your performance summary.
          </p>

          <div className="quiz-score-circle">
            <strong>{percentage}%</strong>
            <span>Your Score</span>
          </div>

          <div className="quiz-result-stats">
            <div>
              <CheckCircle size={20} />
              <strong>{score}</strong>
              <span>Correct</span>
            </div>
            <div>
              <XCircle size={20} />
              <strong>{questions.length - score}</strong>
              <span>Incorrect</span>
            </div>
            <div>
              <AlertCircle size={20} />
              <strong>{questions.length - answeredCount}</strong>
              <span>Unanswered</span>
            </div>
          </div>

          <h3 className="quiz-review-title">Answer Review</h3>

          <div className="quiz-review-list">
            {questions.map((item, index) => {
              const correct = isCorrect(item);
              const userAnswer = answers[item.id];

              return (
                <div className="quiz-review-card" key={item.id}>
                  <div className="quiz-review-heading">
                    <strong>
                      Question {index + 1}: {item.question}
                    </strong>
                    {correct ? (
                      <span className="quiz-correct-label">Correct</span>
                    ) : (
                      <span className="quiz-wrong-label">Incorrect</span>
                    )}
                  </div>

                  <p>
                    <strong>Your answer: </strong>
                    {Array.isArray(userAnswer)
                      ? userAnswer.length
                        ? userAnswer.join(", ")
                        : "Not answered"
                      : userAnswer || "Not answered"}
                  </p>

                  <p>
                    <strong>Correct answer: </strong>
                    {Array.isArray(item.answer)
                      ? item.answer.join(", ")
                      : item.answer}
                  </p>

                  <p className="quiz-explanation">
                    <strong>Explanation: </strong>
                    {item.explanation}
                  </p>
                </div>
              );
            })}
          </div>

          <button className="quiz-retake-btn" onClick={handleRetake}>
            <RotateCcw size={18} />
            Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-page">
      <div className="quiz-header">
        <div>
          <span className="quiz-eyebrow">KNOWLEDGE CHECK</span>
          <h2>Frontend Development Quiz</h2>
          <p>Test your understanding of frontend fundamentals.</p>
        </div>

        <div
          className={`quiz-timer ${
            timeLeft <= 60 ? "quiz-timer-warning" : ""
          }`}
        >
          <Clock size={20} />
          <div>
            <span>Time Remaining</span>
            <strong>{formatTime(timeLeft)}</strong>
          </div>
        </div>
      </div>

      <div className="quiz-progress-section">
        <div className="quiz-progress-info">
          <span>
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}% viewed</span>
        </div>

        <div className="quiz-progress-track">
          <div
            className="quiz-progress-fill"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <div className="quiz-layout">
        <main className="quiz-question-card">
          <div className="quiz-question-top">
            <span className="quiz-question-number">
              Question {currentQuestion + 1}
            </span>
            <span className="quiz-question-type">
              {question.type === "mcq" ? "Single choice" : "Select all that apply"}
            </span>
          </div>

          <h3>{question.question}</h3>

          <p className="quiz-instruction">
            {question.type === "mcq"
              ? "Choose one correct answer."
              : "You can select more than one answer."}
          </p>

          <div className="quiz-options">
            {question.options.map((option, index) => {
              const selected =
                question.type === "mcq"
                  ? currentAnswer === option
                  : (currentAnswer || []).includes(option);

              return (
                <button
                  type="button"
                  key={option}
                  className={`quiz-option ${selected ? "selected" : ""}`}
                  onClick={() =>
                    question.type === "mcq"
                      ? handleSingleAnswer(option)
                      : handleMultipleAnswer(option)
                  }
                >
                  <span className="quiz-option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                  {selected && <CheckCircle size={19} />}
                </button>
              );
            })}
          </div>

          <div className="quiz-question-footer">
            <button
              className="quiz-nav-btn quiz-prev-btn"
              onClick={() =>
                setCurrentQuestion((previous) => Math.max(0, previous - 1))
              }
              disabled={currentQuestion === 0}
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            {currentQuestion < questions.length - 1 ? (
              <button
                className="quiz-nav-btn quiz-next-btn"
                onClick={() =>
                  setCurrentQuestion((previous) =>
                    Math.min(questions.length - 1, previous + 1)
                  )
                }
              >
                Next
                <ChevronRight size={18} />
              </button>
            ) : (
              <button className="quiz-submit-btn" onClick={handleSubmit}>
                <Send size={17} />
                Submit Quiz
              </button>
            )}
          </div>
        </main>

        <aside className="quiz-question-sidebar">
          <h4>Question Navigator</h4>
          <p>Choose a question to visit.</p>

          <div className="quiz-number-grid">
            {questions.map((item, index) => {
              const answer = answers[item.id];
              const answered = Array.isArray(answer)
                ? answer.length > 0
                : Boolean(answer);

              return (
                <button
                  key={item.id}
                  className={`quiz-number ${
                    currentQuestion === index ? "active" : ""
                  } ${answered ? "answered" : ""}`}
                  onClick={() => setCurrentQuestion(index)}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>

          <div className="quiz-legend">
            <span><i className="legend-current" /> Current</span>
            <span><i className="legend-answered" /> Answered</span>
            <span><i className="legend-unanswered" /> Not answered</span>
          </div>

          <div className="quiz-answered-count">
            <strong>{answeredCount}/{questions.length}</strong>
            <span>Questions answered</span>
          </div>

          <button className="quiz-sidebar-submit" onClick={handleSubmit}>
            Submit Quiz
          </button>
        </aside>
      </div>
    </div>
  );
}

export default QuizEngine;
