
import React, { useState, useCallback } from 'react';
import type { QuizQuestion } from '../types';
import Timer from './Timer';

interface QuizInProgressProps {
  questions: QuizQuestion[];
  timeLimit: number;
  onSubmit: (answers: (string | null)[]) => void;
}

const QuizInProgress: React.FC<QuizInProgressProps> = ({ questions, timeLimit, onSubmit }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>(Array(questions.length).fill(null));

  const handleSelectOption = (option: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = option;
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleTimeUp = useCallback(() => {
    onSubmit(userAnswers);
  }, [onSubmit, userAnswers]);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="w-full max-w-4xl mx-auto p-8 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 text-white">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-indigo-400">Quiz in Progress</h2>
        <Timer initialTimeInSeconds={timeLimit} onTimeUp={handleTimeUp} />
      </div>

      <div className="mb-6">
        <div className="flex justify-between mb-1 text-sm text-gray-300">
            <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
          <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="bg-gray-900 p-6 rounded-lg mb-6 min-h-[120px]">
        <h3 className="text-xl font-semibold leading-relaxed">{currentQuestion.question}</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelectOption(option)}
            className={`p-4 rounded-lg text-left transition-all duration-200 border-2 ${
              userAnswers[currentQuestionIndex] === option
                ? 'bg-indigo-500 border-indigo-400 scale-105 shadow-lg'
                : 'bg-gray-700 border-gray-600 hover:bg-gray-600 hover:border-indigo-500'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={handlePrev}
          disabled={currentQuestionIndex === 0}
          className="bg-gray-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-500 disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>
        {currentQuestionIndex === questions.length - 1 ? (
          <button
            onClick={() => onSubmit(userAnswers)}
            className="bg-green-600 text-white font-bold py-2 px-8 rounded-lg hover:bg-green-500 transition-colors"
          >
            Finish Quiz
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="bg-indigo-600 text-white font-bold py-2 px-8 rounded-lg hover:bg-indigo-500 transition-colors"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizInProgress;
