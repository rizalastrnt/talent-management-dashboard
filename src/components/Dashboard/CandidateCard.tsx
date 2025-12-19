import React, { useState } from 'react';
import { Candidate } from '../../types';
import { User, ChevronDown, ChevronUp, Info, TrendingUp, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CandidateCardProps {
  candidate: Candidate;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({ candidate }) => {
  const [expanded, setExpanded] = useState(false);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Ready':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'Ready in 12 Months':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'Not Ready':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Ready in 12 Months':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Not Ready':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getRecommendationColor = (recommendation: string) => {
    if (recommendation.includes('Recommended')) {
      return 'text-green-700 bg-green-50';
    } else if (recommendation.includes('Needs Development')) {
      return 'text-yellow-700 bg-yellow-50';
    } else {
      return 'text-red-700 bg-red-50';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 4.0) return 'text-green-600';
    if (score >= 3.0) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      <div
        className="p-6 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start gap-4 flex-1">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
              {candidate.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-2xl text-gray-800">{candidate.name}</h3>
              <p className="text-lg text-gray-600">{candidate.email}</p>
              {candidate.position && (
                <p className="text-base text-gray-500 mt-2">{candidate.position} • {candidate.department}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon(candidate.readinessStatus)}
            {expanded ? (
              <ChevronUp className="w-6 h-6 text-gray-400" />
            ) : (
              <ChevronDown className="w-6 h-6 text-gray-400" />
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-base text-gray-500 mb-2">Readiness</div>
            <div className={`text-lg font-semibold px-3 py-2 rounded border inline-block ${getStatusColor(candidate.readinessStatus)}`}>
              {candidate.readinessStatus}
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-base text-gray-500 mb-2">Competency Score</div>
            <div className={`text-2xl font-bold ${getScoreColor(candidate.aiScore.competency)}`}>
              {candidate.aiScore.competency.toFixed(1)}/5
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-base text-gray-500 mb-2">Coaching Suitability</div>
            <div className={`text-2xl font-bold ${getScoreColor(candidate.aiScore.coachingSuitability)}`}>
              {candidate.aiScore.coachingSuitability.toFixed(1)}/5
            </div>
          </div>
        </div>

        <div className={`px-4 py-3 rounded-lg text-lg font-semibold ${getRecommendationColor(candidate.aiRecommendation)}`}>
          {candidate.aiRecommendation}
        </div>
      </div>

      <AnimatePresence>
        {expanded && candidate.transparency && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-200 bg-gray-50"
          >
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Info className="w-5 h-5 text-blue-600" />
                <h4 className="font-bold text-gray-800">AI Transparency Breakdown</h4>
              </div>

              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <h5 className="font-semibold text-gray-700 mb-2 flex items-center gap-1">
                  AI Rationale
                  <span title="A summary of how the AI determined your scores, referencing your answers and response patterns.">
                    <Info className="w-4 h-4 text-blue-400 inline" />
                  </span>
                </h5>
                <p className="text-sm text-gray-600">{candidate.transparency.rationale}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 border border-green-200">
                  <h5 className="font-semibold text-green-700 mb-2 flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    Strengths
                    <span title="Key competencies and positive traits identified from your answers. Click for examples.">
                      <Info className="w-4 h-4 text-green-400 inline" />
                    </span>
                  </h5>
                  <ul className="space-y-1">
                    {candidate.transparency.strengths.map((strength, idx) => {
                      let explanation = '';
                      if (strength.toLowerCase().includes('adaptability')) {
                        explanation = 'You demonstrated adaptability by describing how you adjust your approach to different situations, showing flexibility in both your multiple-choice selections and free-text responses.';
                      } else if (strength.toLowerCase().includes('team')) {
                        explanation = 'Your answers highlighted a collaborative leadership style, emphasizing teamwork and inclusivity in your coaching philosophy.';
                      } else if (strength.toLowerCase().includes('strategic')) {
                        explanation = 'You showed strong strategic planning skills, referencing long-term goals and thoughtful preparation in your responses.';
                      } else if (strength.toLowerCase().includes('player development')) {
                        explanation = 'You placed a clear focus on player growth and development, mentioning the importance of nurturing talent over time.';
                      } else if (strength.toLowerCase().includes('communication')) {
                        explanation = 'You value open communication and feedback, as seen in your emphasis on dialogue and constructive criticism.';
                      } else {
                        explanation = 'This strength was identified based on your consistent response patterns and the overall quality of your answers.';
                      }
                      return (
                        <li key={idx} className="text-sm text-gray-600">• {strength}
                          <div className="text-xs text-gray-400 mt-1">{explanation}</div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="bg-white rounded-lg p-4 border border-yellow-200">
                  <h5 className="font-semibold text-yellow-700 mb-2 flex items-center gap-1">
                    Growth Areas
                    <span title="Areas where your responses suggest further development would be beneficial. Click for details.">
                      <Info className="w-4 h-4 text-yellow-400 inline" />
                    </span>
                  </h5>
                  <ul className="space-y-1">
                    {candidate.transparency.growthAreas.map((area, idx) => {
                      let explanation = '';
                      if (area.toLowerCase().includes('tactical')) {
                        explanation = 'Recommended because your responses showed strength in foundational coaching, but less emphasis on advanced game strategy or tactical scenarios. Developing this area can help you handle complex in-game situations and outmaneuver opponents.';
                      } else if (area.toLowerCase().includes('detailed')) {
                        explanation = 'Suggested because some free-text answers were brief. Providing more detail can help demonstrate deeper reflection and experience.';
                      } else if (area.toLowerCase().includes('leadership')) {
                        explanation = 'Indicated due to limited examples of leading under pressure. Building experience in high-stakes leadership will strengthen your coaching profile.';
                      } else {
                        explanation = 'Identified based on your response patterns and overall assessment.';
                      }
                      return (
                        <li key={idx} className="text-sm text-gray-600">• {area}
                          <div className="text-xs text-gray-400 mt-1">{explanation}</div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <h5 className="font-semibold text-purple-700 mb-2 flex items-center gap-1">
                  Key Response Highlights
                  <span title="Notable points or themes from your answers that influenced your evaluation.">
                    <Info className="w-4 h-4 text-purple-400 inline" />
                  </span>
                </h5>
                <ul className="space-y-1">
                  {candidate.transparency.keyHighlights.map((highlight, idx) => {
                    let explanation = '';
                    if (highlight.toLowerCase().includes('long-term')) {
                      explanation = 'Your responses emphasized the importance of long-term player growth, showing a commitment to sustained development rather than short-term results.';
                    } else if (highlight.toLowerCase().includes('thoughtful')) {
                      explanation = 'You provided detailed and thoughtful answers, reflecting careful consideration and depth of experience.';
                    } else if (highlight.toLowerCase().includes('consistent')) {
                      explanation = 'You maintained a consistent approach throughout the assessment, which indicates reliability and a clear coaching philosophy.';
                    } else {
                      explanation = 'This highlight was selected based on notable themes or points in your answers.';
                    }
                    return (
                      <li key={idx} className="text-sm text-gray-600">• {highlight}
                        <div className="text-xs text-gray-400 mt-1">{explanation}</div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <h5 className="font-semibold text-gray-700 mb-2 flex items-center gap-1">
                  Response Patterns
                  <span title="Recurring behaviors or tendencies detected in your answers.">
                    <Info className="w-4 h-4 text-gray-400 inline" />
                  </span>
                </h5>
                <ul className="space-y-1">
                  {candidate.transparency.responsePatterns.map((pattern, idx) => {
                    let explanation = '';
                    if (pattern.toLowerCase().includes('adaptability')) {
                      explanation = 'You frequently referenced adapting to new situations, which suggests you are comfortable with change and can adjust your coaching style as needed.';
                    } else if (pattern.toLowerCase().includes('collaborative')) {
                      explanation = 'You often mentioned collaboration and teamwork, indicating a preference for inclusive decision-making.';
                    } else if (pattern.toLowerCase().includes('strategic')) {
                      explanation = 'You described strategic thinking in your answers, showing that you plan ahead and consider the bigger picture.';
                    } else if (pattern.toLowerCase().includes('communication')) {
                      explanation = 'You highlighted the value of communication and feedback, which is essential for effective coaching.';
                    } else if (pattern.toLowerCase().includes('detailed')) {
                      explanation = 'Your answers were detailed and thorough, reflecting a thoughtful and analytical approach.';
                    } else {
                      explanation = 'This response pattern was identified based on recurring themes in your answers.';
                    }
                    return (
                      <li key={idx} className="text-sm text-gray-600">• {pattern}
                        <div className="text-xs text-gray-400 mt-1">{explanation}</div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="bg-white rounded-lg p-4 border border-green-300">
                <h5 className="font-semibold text-green-700 mb-2 flex items-center gap-1">
                  Learning Path Recommendation
                  <span title="Personalized learning path based on strengths and growth areas.">
                    <Info className="w-4 h-4 text-green-400 inline" />
                  </span>
                </h5>
                <ul className="space-y-1">
                  {/* Example AI-driven recommendations based on strengths/growth areas */}
                  {candidate.transparency.strengths.includes('Adaptability') && (
                    <li className="text-sm text-gray-600">• Advanced workshop: "Adaptive Coaching in Dynamic Environments"
                      <div className="text-xs text-gray-400 mt-1">Justification: You demonstrated adaptability in your responses, showing readiness to handle changing situations. This workshop will deepen your skills in dynamic coaching scenarios.</div>
                    </li>
                  )}
                  {candidate.transparency.strengths.includes('Team leadership') && (
                    <li className="text-sm text-gray-600">• Leadership seminar: "Building High-Performing Teams"
                      <div className="text-xs text-gray-400 mt-1">Justification: Your answers highlighted strong team leadership. This seminar will help you further develop strategies for motivating and managing teams.</div>
                    </li>
                  )}
                  {candidate.transparency.growthAreas.some(area => area.toLowerCase().includes('strategic')) && (
                    <li className="text-sm text-gray-600">• Online course: "Strategic Planning for Coaches"
                      <div className="text-xs text-gray-400 mt-1">Justification: Strategic planning was identified as a growth area. This course will provide frameworks and tools to enhance your long-term planning abilities.</div>
                    </li>
                  )}
                  {candidate.transparency.growthAreas.some(area => area.toLowerCase().includes('communication')) && (
                    <li className="text-sm text-gray-600">• Microlearning: "Effective Communication & Feedback"
                      <div className="text-xs text-gray-400 mt-1">Justification: Communication skills were noted as an area for improvement. This microlearning module will help you deliver feedback and foster open dialogue.</div>
                    </li>
                  )}
                  {candidate.transparency.growthAreas.some(area => area.toLowerCase().includes('tactical')) && (
                    <li className="text-sm text-gray-600">• Mentorship: "Tactical Mastery with Senior Coach"
                      <div className="text-xs text-gray-400 mt-1">Justification: Tactical planning was recommended for development. Mentorship will provide hands-on experience and expert guidance in tactical decision-making.</div>
                    </li>
                  )}
                  {/* Fallback if no specific recommendations */}
                  {(!candidate.transparency.strengths.length && !candidate.transparency.growthAreas.length) && (
                    <li className="text-sm text-gray-600">• Personalized learning path will be provided after more assessment data is available.</li>
                  )}
                </ul>
              </div>

              <details className="bg-white rounded-lg p-4 border border-gray-200">
                <summary className="font-semibold text-gray-700 cursor-pointer">
                  View Scoring Rubric
                </summary>
                <p className="text-sm text-gray-600 mt-3">{candidate.transparency.scoringRubric}</p>
              </details>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

