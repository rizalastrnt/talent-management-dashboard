import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Answer } from '../../types';
import { mockAssessment } from '../../data/mockData';
import { AIService } from '../../services/aiService';
import { CheckCircle, TrendingUp, TrendingDown, Info, Sparkles, BookOpen, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export const AssessmentResults: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState<{
    score: any;
    transparency: any;
  } | null>(null);

  const answers = (location.state?.answers || []) as Answer[];

  useEffect(() => {
    const evaluateAnswers = async () => {
      setLoading(true);
      try {
        const evaluation = await AIService.evaluateAnswers(mockAssessment.questions, answers);
        setResults(evaluation);
      } catch (error) {
        console.error('Failed to evaluate answers:', error);
      } finally {
        setLoading(false);
      }
    };

    if (answers.length > 0) {
      evaluateAnswers();
    }
  }, [answers]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">AI is evaluating your assessment...</p>
        </div>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No results available.</p>
          <button
            onClick={() => navigate('/assessment')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Take Assessment
          </button>
        </div>
      </div>
    );
  }

  const { score, transparency } = results;

  const competencyData = [
    { dimension: 'Leadership', score: score.competency * 0.25 * 100 },
    { dimension: 'Communication', score: score.competency * 0.20 * 100 },
    { dimension: 'Strategic Thinking', score: score.competency * 0.20 * 100 },
    { dimension: 'Player Development', score: score.competency * 0.20 * 100 },
    { dimension: 'Adaptability', score: score.competency * 0.15 * 100 },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 4.0) return 'text-green-600';
    if (score >= 3.0) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getReadinessStatus = (competency: number) => {
    if (competency >= 4.0) return { status: 'Ready', color: 'bg-green-100 text-green-800' };
    if (competency >= 3.0) return { status: 'Ready in 12 Months', color: 'bg-yellow-100 text-yellow-800' };
    return { status: 'Not Ready', color: 'bg-red-100 text-red-800' };
  };

  const readiness = getReadinessStatus(score.competency);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-lg p-8 mb-6 text-center"
        >
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Assessment Complete!</h1>
          <p className="text-gray-600">Your results have been evaluated by AI</p>
        </motion.div>

        {/* Score Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <div className="text-sm text-gray-600 mb-2">Coaching Competency</div>
            <div className={`text-4xl font-bold mb-2 ${getScoreColor(score.competency)}`}>
              {score.competency.toFixed(1)}
            </div>
            <div className="text-sm text-gray-500">out of 5.0</div>
            <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  score.competency >= 4.0 ? 'bg-green-500' :
                  score.competency >= 3.0 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${(score.competency / 5) * 100}%` }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <div className="text-sm text-gray-600 mb-2">Coaching Suitability</div>
            <div className={`text-4xl font-bold mb-2 ${getScoreColor(score.coachingSuitability)}`}>
              {score.coachingSuitability.toFixed(1)}
            </div>
            <div className="text-sm text-gray-500">out of 5.0</div>
            <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  score.coachingSuitability >= 4.0 ? 'bg-green-500' :
                  score.coachingSuitability >= 3.0 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${(score.coachingSuitability / 5) * 100}%` }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <div className="text-sm text-gray-600 mb-2">AI Confidence</div>
            <div className="text-4xl font-bold mb-2 text-blue-600">
              {score.confidence}%
            </div>
            <div className="text-sm text-gray-500">evaluation confidence</div>
            <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all"
                style={{ width: `${score.confidence}%` }}
              />
            </div>
          </motion.div>
        </div>

        {/* Readiness Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-lg p-6 mb-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">Readiness Status</div>
              <div className={`text-xl font-bold px-4 py-2 rounded-lg inline-block ${readiness.color}`}>
                {readiness.status}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Competency Breakdown Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-lg p-6 mb-6"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp className="w-6 h-6" />
            Competency Breakdown
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={competencyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="dimension" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="score" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* AI Transparency Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg shadow-lg p-8 mb-6 border border-purple-200"
        >
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-800">AI Transparency & Insights</h2>
          </div>

          {/* Rationale */}
          <div className="bg-white rounded-lg p-6 mb-6 border border-purple-200">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-600" />
              Evaluation Rationale
            </h3>
            <p className="text-gray-700 leading-relaxed">{transparency.rationale}</p>
          </div>

          {/* Strengths and Growth Areas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-lg p-6 border border-green-200">
              <h3 className="font-bold text-green-700 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Your Strengths
              </h3>
              <ul className="space-y-2">
                {transparency.strengths.map((strength: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 border border-yellow-200">
              <h3 className="font-bold text-yellow-700 mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                Areas for Growth
              </h3>
              <ul className="space-y-2">
                {transparency.growthAreas.map((area: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <div className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5">•</div>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Key Highlights */}
          <div className="bg-white rounded-lg p-6 mb-6 border border-blue-200">
            <h3 className="font-bold text-blue-700 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Key Response Highlights
            </h3>
            <ul className="space-y-2">
              {transparency.keyHighlights.map((highlight: string, idx: number) => (
                <li key={idx} className="text-gray-700 flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Response Patterns */}
          <div className="bg-white rounded-lg p-6 mb-6 border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-4">Response Patterns Identified</h3>
            <ul className="space-y-2">
              {transparency.responsePatterns.map((pattern: string, idx: number) => (
                <li key={idx} className="text-gray-700 flex items-start gap-2">
                  <span className="text-gray-400">•</span>
                  <span>{pattern}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Scoring Rubric */}
          <details className="bg-white rounded-lg p-6 border border-gray-200">
            <summary className="font-bold text-gray-800 cursor-pointer flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              View Scoring Rubric & Criteria
            </summary>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-gray-700 leading-relaxed">{transparency.scoringRubric}</p>
            </div>
          </details>
        </motion.div>

        {/* Actions */}
        <div className="text-center">
          <button
            onClick={() => navigate('/assessment')}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 font-semibold"
          >
            Return to Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

