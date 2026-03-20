import React from "react";

const Results = ({ score, totalQuestionNum, restartQuiz, rewatchQuiz }) => {
  const percentage = Math.round((score / totalQuestionNum) * 100);

  const getMessage = () => {
    if (percentage === 100) return "🎉 Xuất sắc! Bạn trả lời đúng tất cả!";
    if (percentage >= 80) return "👏 Rất tốt! Bạn làm rất tốt!";
    if (percentage >= 50) return "👍 Khá ổn! Hãy cố gắng hơn nhé!";
    return "💪 Đừng nản! Hãy thử lại để cải thiện nhé!";
  };

  return (
    <div className="quiz-container">
      <div className="quiz-card result-card">
        <h2 className="result-title">🎯 Kết quả</h2>

        <div className="score-circle">
          <span className="score-value">{percentage}%</span>
          <span className="score-detail">
            {score}/{totalQuestionNum}
          </span>
        </div>

        <p className="result-message">{getMessage()}</p>

        <div className="result-buttons">
          <button className="nav-btn secondary" onClick={rewatchQuiz}>
            🔍 Xem lại
          </button>
          <button className="nav-btn primary" onClick={restartQuiz}>
            🔄 Làm lại
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
