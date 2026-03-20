import React, { useEffect, useState } from "react";
import Results from "./Results";
import "../index.css";
import { quizData } from "../data/data";

const Quiz = () => {
  const [optionSelected, setOptionSelected] = useState("");
  const [userAnswers, setUserAnswers] = useState(
    Array.from({ length: quizData.length }),
  );
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isQuizEnded, setIsQuizEnded] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelectOption = (option, index) => {
    if (!optionSelected) {
      if (option === quizData[currentQuestion].answer) {
        setScore((prev) => prev + 1);
      }

      setOptionSelected(option);
      const newUserAnswers = [...userAnswers];
      newUserAnswers[currentQuestion] = index;
      setUserAnswers(newUserAnswers);
    }
  };

  const goNext = () => {
    if (currentQuestion === quizData.length - 1) {
      setIsQuizEnded(true);
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setIsQuizEnded(false);
    setOptionSelected("");
    setScore(0);
    setUserAnswers(Array.from({ length: quizData.length }));
  };

  const rewatchQuiz = () => {
    setCurrentQuestion(0);
    setIsQuizEnded(false);
  };

  useEffect(() => {
    const answerIndex = userAnswers[currentQuestion];
    if (answerIndex !== undefined) {
      setOptionSelected(quizData[currentQuestion].options[answerIndex]);
    } else {
      setOptionSelected("");
    }
  }, [currentQuestion, userAnswers]);

  if (isQuizEnded) {
    return (
      <Results
        score={score}
        totalQuestionNum={quizData.length}
        restartQuiz={restartQuiz}
        rewatchQuiz={rewatchQuiz}
      />
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        <div className="quiz-header">
          <h2>
            Câu {currentQuestion + 1} / {quizData.length}
          </h2>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${((currentQuestion + 1) / quizData.length) * 100}%`,
              }}
            />
          </div>
        </div>

        <p className="question">{quizData[currentQuestion].question}</p>

        <div className="options">
          {quizData[currentQuestion].options.map((option, index) => {
            const isCorrect = option === quizData[currentQuestion].answer;
            const isSelected = optionSelected === option;

            return (
              <button
                key={index}
                className={`option-btn
                  ${isSelected ? "selected" : ""}
                  ${
                    optionSelected && isCorrect
                      ? "correct"
                      : optionSelected && isSelected && !isCorrect
                        ? "incorrect"
                        : ""
                  }
                `}
                disabled={!!optionSelected}
                onClick={() => handleSelectOption(option, index)}
              >
                {option}
              </button>
            );
          })}
        </div>

        {optionSelected && (
          <div className="feedback">
            {optionSelected === quizData[currentQuestion].answer ? (
              <p className="correct-text">✅ Chính xác!</p>
            ) : (
              <p className="incorrect-text">
                ❌ Sai rồi. Đáp án đúng là:{" "}
                <strong>{quizData[currentQuestion].answer}</strong>
              </p>
            )}
          </div>
        )}

        <div className="nav-buttons">
          <button
            className="nav-btn secondary"
            onClick={goBack}
            disabled={currentQuestion === 0}
          >
            Quay lại
          </button>
          <button
            className="nav-btn primary"
            onClick={goNext}
            disabled={!optionSelected}
          >
            {currentQuestion === quizData.length - 1
              ? "Hoàn thành"
              : "Tiếp theo"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
