import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import QuizzItem from "./QuizzItem";
import { quizzes } from "./Quizzdata";

const QuizzList = () => {
  const { id } = useParams(); // ✅ get course id from URL
  const navigate = useNavigate();
  const courseQuizzes = quizzes[id] || []; // use id from URL

  const [score, setScore] = useState(0);

  const handleComplete = () => setScore((prev) => prev + 1);

  return (
    <section className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-8">
          🧠 Course Quiz
        </h1>

        {courseQuizzes.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No quizzes available for this course.
          </p>
        ) : (
          <>
            {courseQuizzes.map((quiz) => (
              <QuizzItem key={quiz.id} quiz={quiz} onComplete={handleComplete} />
            ))}

            <div className="text-center mt-8 border-t pt-6">
              <p className="text-lg font-semibold text-gray-700 mb-3">
                Score: {score} / {courseQuizzes.length}
              </p>
              
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default QuizzList;
