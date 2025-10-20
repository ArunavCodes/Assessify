
import React, { useState, useRef } from 'react';
import { Upload, Clock } from 'lucide-react';

interface QuizSetupProps {
  onCreateQuiz: (content: string, timeLimit: number) => void;
  error: string | null;
}

const QuizSetup: React.FC<QuizSetupProps> = ({ onCreateQuiz, error }) => {
  const [content, setContent] = useState('');
  const [timeLimit, setTimeLimit] = useState(10);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setContent(text);
      };
      reader.onerror = () => {
        alert('Error reading file.');
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      alert('Please provide some content for the quiz.');
      return;
    }
    if (timeLimit <= 0) {
      alert('Please set a valid time limit.');
      return;
    }
    onCreateQuiz(content, timeLimit * 60); // convert minutes to seconds
  };
  
  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-8 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700">
      <h1 className="text-4xl font-bold text-center text-white mb-2">Gemini Quiz Maker</h1>
      <p className="text-center text-gray-400 mb-8">Generate a quiz from any text content in seconds.</p>
      
      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
          <strong className="font-bold">Oops! </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="content" className="block text-lg font-medium text-gray-300 mb-2">
            Paste your content here
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste your notes, an article, or any text to generate MCQs..."
            className="w-full h-48 p-4 bg-gray-900 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
          />
        </div>

        <div className="flex items-center justify-center text-gray-500">
            <span className="flex-grow border-t border-gray-600"></span>
            <span className="mx-4">OR</span>
            <span className="flex-grow border-t border-gray-600"></span>
        </div>

        <div>
            <label className="block text-lg font-medium text-gray-300 mb-2">
            Upload a file
            </label>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept=".txt,.pdf,.md"
            />
            <button
                type="button"
                onClick={triggerFileSelect}
                className="w-full flex items-center justify-center gap-3 p-4 bg-gray-700 border-2 border-dashed border-gray-500 rounded-lg text-gray-300 hover:bg-gray-600 hover:border-indigo-500 transition-all"
            >
                <Upload size={20} />
                <span>{fileName || 'Click to upload a .txt, .pdf, or .md file'}</span>
            </button>
        </div>


        <div>
          <label htmlFor="time" className="flex items-center gap-2 text-lg font-medium text-gray-300 mb-2">
            <Clock size={20} />
            Set Time Limit (minutes)
          </label>
          <input
            type="number"
            id="time"
            value={timeLimit}
            onChange={(e) => setTimeLimit(Number(e.target.value))}
            min="1"
            className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white font-bold py-4 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 transform hover:scale-105 transition-all duration-200 text-lg"
        >
          Create Quiz
        </button>
      </form>
    </div>
  );
};

export default QuizSetup;
