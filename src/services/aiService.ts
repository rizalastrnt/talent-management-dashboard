import { AssessmentQuestion, Answer, AIScore, AITransparency } from '../types';

// Simulated AI service - In production, this would call actual AI APIs
export class AIService {
  static async generateQuestion(
    type: 'multiple-choice' | 'free-text',
    topic: string
  ): Promise<Partial<AssessmentQuestion>> {
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (type === 'multiple-choice') {
      return {
        type: 'multiple-choice',
        question: `Based on ${topic}, which approach best describes your preference?`,
        options: [
          { id: 'opt1', text: 'Approach A: Structured and systematic' },
          { id: 'opt2', text: 'Approach B: Flexible and adaptive' },
          { id: 'opt3', text: 'Approach C: Collaborative and inclusive' },
          { id: 'opt4', text: 'Approach D: Direct and decisive' },
        ],
      };
    } else {
      return {
        type: 'free-text',
        question: `Please describe your experience and approach related to ${topic}. Include specific examples if possible.`,
      };
    }
  }

  static async evaluateAnswers(
    questions: AssessmentQuestion[],
    answers: Answer[]
  ): Promise<{ score: AIScore; transparency: AITransparency }> {
    // Simulate AI evaluation delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock AI scoring logic - In production, this would use actual AI
    let totalScore = 0;
    const responsePatterns: string[] = [];
    const strengths: string[] = [];
    const growthAreas: string[] = [];
    const keyHighlights: string[] = [];

    answers.forEach((answer, index) => {
      const question = questions.find(q => q.id === answer.questionId);
      if (!question) return;

      // Analyze response patterns
      if (question.type === 'multiple-choice' && Array.isArray(answer.answer)) {
        const selectedOption = question.options?.find(
          opt => opt.id === answer.answer[0]
        );
        if (selectedOption) {
          if (selectedOption.text.includes('Adapt') || selectedOption.text.includes('Flexible')) {
            responsePatterns.push('Shows adaptability in decision-making');
            strengths.push('Adaptability');
            totalScore += 0.8;
          }
          if (selectedOption.text.includes('Collaborative') || selectedOption.text.includes('Team')) {
            responsePatterns.push('Demonstrates collaborative leadership style');
            strengths.push('Team leadership');
            totalScore += 0.9;
          }
          if (selectedOption.text.includes('Strategic') || selectedOption.text.includes('Plan')) {
            responsePatterns.push('Exhibits strategic thinking');
            strengths.push('Strategic planning');
            totalScore += 0.85;
          }
        }
      }

      if (question.type === 'free-text' && typeof answer.answer === 'string') {
        const text = answer.answer.toLowerCase();
        if (text.length > 100) {
          responsePatterns.push('Provides detailed, thoughtful responses');
          totalScore += 0.7;
        }
        if (text.includes('player') || text.includes('development') || text.includes('growth')) {
          responsePatterns.push('Focuses on player development');
          strengths.push('Player development focus');
          totalScore += 0.9;
          keyHighlights.push('Emphasizes long-term player growth');
        }
        if (text.includes('communication') || text.includes('feedback') || text.includes('dialogue')) {
          responsePatterns.push('Values communication and feedback');
          strengths.push('Communication skills');
          totalScore += 0.85;
        }
        if (text.includes('adapt') || text.includes('flexible') || text.includes('adjust')) {
          responsePatterns.push('Shows adaptability in approach');
          strengths.push('Adaptability');
          totalScore += 0.8;
        }
        if (text.length < 50) {
          growthAreas.push('More detailed responses needed');
          totalScore -= 0.3;
        }
      }
    });

    // Calculate competency score (1-5)
    const competency = Math.min(5, Math.max(1, (totalScore / answers.length) * 1.2 + 2.5));
    
    // Coaching suitability is similar but slightly adjusted
    const coachingSuitability = Math.min(5, competency + (Math.random() * 0.4 - 0.2));

    // Determine rationale
    let rationale = '';
    if (competency >= 4.0) {
      rationale = 'Strong coaching competencies demonstrated across multiple dimensions. Responses show clear leadership qualities, strategic thinking, and commitment to player development.';
    } else if (competency >= 3.0) {
      rationale = 'Good foundational coaching skills with identified areas for development. Shows promise with structured growth plan.';
    } else {
      rationale = 'Developing coaching competencies. Would benefit from additional experience and training in key coaching areas.';
    }

    // Add default growth areas if none identified
    if (growthAreas.length === 0 && competency < 4.5) {
      growthAreas.push('Advanced strategic planning');
      growthAreas.push('Leadership in high-pressure situations');
    }

    return {
      score: {
        competency: Math.round(competency * 10) / 10,
        coachingSuitability: Math.round(coachingSuitability * 10) / 10,
        confidence: Math.min(95, Math.max(70, 75 + Math.round(competency * 5))),
      },
      transparency: {
        rationale,
        keyHighlights: keyHighlights.length > 0 ? keyHighlights : [
          'Consistent response patterns across assessment',
          'Shows thoughtful consideration in answers',
        ],
        strengths: [...new Set(strengths)], // Remove duplicates
        growthAreas: growthAreas.length > 0 ? growthAreas : ['Continued development recommended'],
        scoringRubric: 'Coaching competency evaluated across 5 dimensions: Leadership (25%), Communication (20%), Strategic Thinking (20%), Player Development (20%), Adaptability (15%). Each response is analyzed for patterns indicating these competencies.',
        responsePatterns,
      },
    };
  }
}

