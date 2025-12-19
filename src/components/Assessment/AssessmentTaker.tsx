import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockAssessment } from '../../data/mockData';
import { Answer } from '../../types';
import { CheckCircle, ArrowRight, ArrowLeft, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AssessmentTaker: React.FC = () => {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const currentQuestion = mockAssessment.questions[currentQuestionIndex];
  const currentAnswer = answers.find(a => a.questionId === currentQuestion.id);

  const handleAnswerChange = (value: string | string[]) => {
    const existingIndex = answers.findIndex(a => a.questionId === currentQuestion.id);
    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      answer: value,
    };

    if (existingIndex >= 0) {
      setAnswers([...answers.slice(0, existingIndex), newAnswer, ...answers.slice(existingIndex + 1)]);
    } else {
      setAnswers([...answers, newAnswer]);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < mockAssessment.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    if (!window.confirm('Are you sure you want to submit? You cannot change your answers after submission.')) {
      return;
    }

    setSubmitting(true);
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Navigate to results with answers
    navigate('/assessment/results', { state: { answers } });
  };

  const isAnswered = (questionId: string) => {
    const answer = answers.find(a => a.questionId === questionId);
    if (!answer) return false;
    if (Array.isArray(answer.answer)) {
      return answer.answer.length > 0;
    }
    return answer.answer.trim().length > 0;
  };

  const allRequiredAnswered = mockAssessment.questions
    .filter(q => q.required)
    .every(q => isAnswered(q.id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{mockAssessment.title}</h1>
          <p className="text-gray-600">{mockAssessment.description}</p>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Question {currentQuestionIndex + 1} of {mockAssessment.questions.length}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round(((currentQuestionIndex + 1) / mockAssessment.questions.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / mockAssessment.questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Cards Navigation */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <div className="grid grid-cols-7 gap-2">
            {mockAssessment.questions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestionIndex(idx)}
                className={`aspect-square rounded-lg text-xs font-medium transition-all ${
                  idx === currentQuestionIndex
                    ? 'bg-blue-600 text-white scale-110'
                    : isAnswered(q.id)
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-lg shadow-lg p-8 mb-6"
          >
            <div className="flex items-start gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                {currentQuestionIndex + 1}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800 mb-4">{currentQuestion.question}</h2>
                {currentQuestion.required && (
                  <span className="inline-block text-xs text-red-600 bg-red-50 px-2 py-1 rounded">
                    Required
                  </span>
                )}
              </div>
            </div>

            {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
              <div className="space-y-3">
                {currentQuestion.options.map((option) => {
                  const isSelected = Array.isArray(currentAnswer?.answer) && 
                                    currentAnswer.answer.includes(option.id);
                  return (
                    <label
                      key={option.id}
                      className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${currentQuestion.id}`}
                        value={option.id}
                        checked={isSelected}
                        onChange={() => handleAnswerChange([option.id])}
                        className="sr-only"
                      />
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          isSelected ? 'border-blue-600' : 'border-gray-300'
                        }`}>
                          {isSelected && <div className="w-3 h-3 bg-blue-600 rounded-full" />}
                        </div>
                        <span className="flex-1">{option.text}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            )}

            {currentQuestion.type === 'free-text' && (
              <textarea
                value={Array.isArray(currentAnswer?.answer) ? '' : (currentAnswer?.answer || '')}
                onChange={(e) => handleAnswerChange(e.target.value)}
                placeholder="Type your answer here..."
                rows={8}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Previous
          </button>

          {currentQuestionIndex < mockAssessment.questions.length - 1 ? (
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 flex items-center gap-2 font-medium"
            >
              Next
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!allRequiredAnswered || submitting}
              className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 ${
                allRequiredAnswered && !submitting
                  ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {submitting ? (
                'Submitting...'
              ) : (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Submit Assessment
                </>
              )}
            </button>
          )}
        </div>

        {!allRequiredAnswered && (
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600" />
            <p className="text-sm text-yellow-800">
              Please answer all required questions before submitting.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

