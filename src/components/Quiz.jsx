import React, { useEffect, useState } from "react";
import Results from "./Results";
import { quizData } from "../data/data";

const Quiz = () => {
  const [optionSelected, setOptionSelected] = useState("");
  const [userAnswers, setUserAnswers] = useState(
    Array.from({ length: quizData.length }),
  );
  const [currentQuesion, setCurrentQuestion] = useState(0);

  const [isQuizEnded, setIsQuizEnded] = useState(false);

  const [score, setScore] = useState(0);

  const handleSelctOption = (option, index) => {
    if (option === quizData[currentQuesion].answer) {
      setScore((prev) => prev + 1);
    }

    setOptionSelected(option);
    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuesion] = index;
    setUserAnswers(newUserAnswers);
  };

  const goNext = () => {
    if (currentQuesion === quizData.length - 1) {
      setIsQuizEnded(true);
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  };
  const goBack = () => {
    if (currentQuesion > 0) {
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
    const answer = Number(userAnswers[currentQuesion]);
    const pastOptionSelected = quizData[currentQuesion].options[answer];
    if (answer !== undefined) {
      setOptionSelected(pastOptionSelected);
    } else {
      setOptionSelected("");
    }
  }, [currentQuesion, userAnswers]);

  // useEffect(() => {
  //   if (optionSelected === quizData[currentQuesion].answer) {
  //     setScore((prev) => prev + 1);
  //   }
  // }, [optionSelected]);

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
    <>
      <h2>cau {currentQuesion + 1}</h2>
      <p className="question">{quizData[currentQuesion].question}</p>
      {quizData[currentQuesion].options.map((option, index) => (
        <button
          key={index}
          className={`option ${optionSelected === option ? "selected" : ""}`}
          // disabled={!!optionSelected && optionSelected !== option}
          disabled={!!optionSelected}
          onClick={() => handleSelctOption(option, index)}
        >
          {option}
        </button>
      ))}
      {optionSelected ? (
        optionSelected === quizData[currentQuesion].answer ? (
          <p className="correct-answer">Câu trả lời của bạn chính xác</p>
        ) : (
          <p className="incorrect-answer">Câu trả lời của bạn chưa chính xác</p>
        )
      ) : (
        ""
      )}
      {/* <p>cau tra loi cua ban: {optionSelected}</p> */}

      <div className="nav-buttons">
        <button onClick={goBack} disabled={currentQuesion === 0}>
          Quay lai
        </button>
        <button onClick={goNext} disabled={!optionSelected}>
          {currentQuesion === quizData.length - 1
            ? "Hoàng thành quiz"
            : "Kế tiếp"}
        </button>
      </div>
    </>
  );
};
export default Quiz;
