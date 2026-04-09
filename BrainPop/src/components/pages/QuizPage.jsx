import React from "react";
import { useParams, Link } from "react-router-dom";

const QuizPage = () => {
  const { title } = useParams();

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-6">
        Quiz: {title.replace(/-/g, " ")}
      </h1>

      <p className="text-gray-400 mb-6">
        Quiz UI will go here (MCQs, timer, score, etc.)
      </p>

      <Link to="/" className="px-6 py-3 bg-purple-600 rounded-xl">
        Back Home
      </Link>
    </div>
  );
};

export default QuizPage;