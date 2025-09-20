'use client';

import React, { useState } from 'react';
import { useWeb3 } from '../contexts/Web3Context';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

const sampleQuestions: Question[] = [
  {
    id: 1,
    question: "What is the native token of Avalanche network?",
    options: ["AVAX", "AVAL", "SNOW", "ICE"],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "Which consensus mechanism does Avalanche use?",
    options: ["Proof of Work", "Proof of Stake", "Avalanche Consensus", "Delegated Proof of Stake"],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What is the chain ID of Avalanche C-Chain?",
    options: ["43114", "1", "137", "56"],
    correctAnswer: 0
  }
];

const QuizApp: React.FC = () => {
  const { account, chainId } = useWeb3();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === sampleQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizCompleted(false);
  };

  const formatAddress = (address: string): string => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (quizCompleted) {
    return (
      <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Completed! 🎉</h2>
          <div className="mb-6">
            <p className="text-xl text-gray-600 mb-2">
              Your Score: <span className="font-bold text-blue-600">{score}/{sampleQuestions.length}</span>
            </p>
            <p className="text-gray-500">
              Percentage: <span className="font-bold">{Math.round((score / sampleQuestions.length) * 100)}%</span>
            </p>
          </div>
          
          <div className="bg-gray-100 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-600 mb-1">Authenticated as:</p>
            <p className="font-mono text-sm">{formatAddress(account!)}</p>
            <p className="text-xs text-gray-500 mt-1">
              Network: {chainId === '0xa86a' ? 'Avalanche' : `Chain ID: ${chainId}`}
            </p>
          </div>
          
          <button
            onClick={handleRestart}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Take Quiz Again
          </button>
        </div>
      </div>
    );
  }

  const question = sampleQuestions[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Web3 Quiz</h2>
          <span className="text-sm text-gray-500">
            Question {currentQuestion + 1} of {sampleQuestions.length}
          </span>
        </div>
        
        <div className="bg-gray-100 p-3 rounded-lg mb-4">
          <p className="text-sm text-gray-600 mb-1">Authenticated as:</p>
          <p className="font-mono text-sm">{formatAddress(account!)}</p>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          {question.question}
        </h3>
        
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                selectedAnswer === index
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-500">
          Score: {score}/{currentQuestion}
        </div>
        
        <button
          onClick={handleNextQuestion}
          disabled={selectedAnswer === null}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {currentQuestion === sampleQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  );
};

export default QuizApp;
