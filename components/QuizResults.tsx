
import React from 'react';
import type { QuizQuestion } from '../types';
import { Check, X } from 'lucide-react';

interface QuizResultsProps {
  questions: QuizQuestion[];
  userAnswers: (string | null)[];
  onRestart: () => void;
}

const QuizResults: React.FC<QuizResultsProps> = ({ questions, userAnswers, onRestart }) => {
  const score = userAnswers.reduce((acc, answer, index) => {
    return answer === questions[index].correctAnswer ? acc + 1 : acc;
  }, 0);

  const scorePercentage = Math.round((score / questions.length) * 100);

  return (
    <div className="w-full max-w-4xl mx-auto p-8 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 text-white">
      <h2 className="text-4xl font-bold text-center text-indigo-400 mb-4">Quiz Complete!</h2>
      <div className="text-center mb-8">
        <p className="text-2xl text-gray-300">Your Score:</p>
        <p className="text-6xl font-bold text-white my-2">{score} / {questions.length}</p>
        <p className="text-2xl text-gray-300">({scorePercentage}%)</p>
      </div>

      <div className="space-y-4 mb-8">
        <h3 className="text-2xl font-semibold border-b border-gray-600 pb-2 mb-4">Review Your Answers</h3>
        {questions.map((question, index) => {
          const userAnswer = userAnswers[index];
          const isCorrect = userAnswer === question.correctAnswer;
          
          return (
            <div key={index} className={`p-4 rounded-lg border-l-4 ${isCorrect ? 'bg-green-900/40 border-green-500' : 'bg-red-900/40 border-red-500'}`}>
              <p className="font-bold mb-2">{index + 1}. {question.question}</p>
              <div className="flex items-center gap-2">
                {isCorrect ? <Check className="text-green-500" size={20} /> : <X className="text-red-500" size={20} />}
                <p className={isCorrect ? 'text-gray-300' : 'text-red-400 line-through'}>
                  Your answer: {userAnswer || 'Not answered'}
                </p>
              </div>
              {!isCorrect && (
                 <p className="text-green-400 mt-1">
                  Correct answer: {question.correctAnswer}
                 </p>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="text-center">
        <button
          onClick={onRestart}
          className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 transform hover:scale-105 transition-all duration-200 text-lg"
        >
          Create Another Quiz
        </button>
      </div>
    </div>
  );
};

export default QuizResults;
