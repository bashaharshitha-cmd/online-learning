import React, { useState } from "react";

const QuizzItem = ({ quiz, onComplete }) => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (questionIndex, option) => {
    setAnswers({ ...answers, [questionIndex]: option });
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onComplete(true); // mark quiz as completed
  };

  return (
    <div className="p-4 mb-4 border rounded-lg shadow-sm bg-white">
      <h3 className="font-semibold text-blue-700 mb-2">{quiz.title}</h3>
      {quiz.questions.map((q, idx) => (
        <div key={idx} className="mb-3">
          <p className="font-medium">{q.q}</p>
          <div className="flex flex-col mt-1">
            {q.options.map((opt, i) => (
              <label key={i} className="inline-flex items-center mb-1">
                <input
                  type="radio"
                  name={`${quiz.id}-${idx}`}
                  value={opt}
                  disabled={submitted}
                  checked={answers[idx] === opt}
                  onChange={() => handleSelect(idx, opt)}
                  className="mr-2"
                />
                {opt}
              </label>
            ))}
          </div>
        </div>
      ))}
      {!submitted && (
        <button
          onClick={handleSubmit}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Submit Quiz
        </button>
      )}
      {submitted && <p className="text-green-600 font-semibold mt-2">Quiz Completed ✅</p>}
    </div>
  );
};

export default QuizzItem;
