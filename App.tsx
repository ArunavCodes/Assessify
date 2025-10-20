
import React, { useState, useCallback } from 'react';
import QuizSetup from './components/QuizSetup';
import Spinner from './components/Spinner';
import QuizInProgress from './components/QuizInProgress';
import QuizResults from './components/QuizResults';
import { createQuizFromContent } from './services/geminiService';
import type { AppState, QuizQuestion } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('setup');
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [timeLimit, setTimeLimit] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleCreateQuiz = useCallback(async (content: string, time: number) => {
    setAppState('loading');
    setError(null);
    try {
      const questions = await createQuizFromContent(content);
      if (questions.length === 0) {
        throw new Error("No questions could be generated from the provided content.");
      }
      setQuizQuestions(questions);
      setTimeLimit(time);
      setAppState('inProgress');
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
      setAppState('setup');
    }
  }, []);

  const handleSubmitQuiz = useCallback((answers: (string | null)[]) => {
    setUserAnswers(answers);
    setAppState('results');
  }, []);

  const handleRestart = useCallback(() => {
    setQuizQuestions([]);
    setUserAnswers([]);
    setTimeLimit(0);
    setError(null);
    setAppState('setup');
  }, []);

  const renderContent = () => {
    switch (appState) {
      case 'setup':
        return <QuizSetup onCreateQuiz={handleCreateQuiz} error={error} />;
      case 'loading':
        return <Spinner />;
      case 'inProgress':
        return <QuizInProgress questions={quizQuestions} timeLimit={timeLimit} onSubmit={handleSubmitQuiz} />;
      case 'results':
        return <QuizResults questions={quizQuestions} userAnswers={userAnswers} onRestart={handleRestart} />;
      default:
        return <div>Something went wrong.</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center p-4">
      <main className="w-full">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
