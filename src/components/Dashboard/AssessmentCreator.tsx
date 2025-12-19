
import React, { useState, useRef } from 'react';
import { mockCandidates } from '../../data/mockData';
import { FileText } from 'lucide-react';
import { AssessmentQuestion } from '../../types';

// Renamed and refactored for Assessment Library
interface Assessment {
  id: string;
  title: string;
  questions: AssessmentQuestion[];
}


const mockAssessments: Assessment[] = [
  {
    id: 'a1',
    title: 'Coaching Competency Assessment',
    questions: [
      { id: 'q1', type: 'multiple-choice', question: 'Which approach best describes your coaching style?', options: [
        { id: 'opt1', text: 'Structured and systematic' },
        { id: 'opt2', text: 'Flexible and adaptive' },
        { id: 'opt3', text: 'Collaborative and inclusive' },
        { id: 'opt4', text: 'Direct and decisive' },
      ], required: true, order: 1 },
      { id: 'q2', type: 'free-text', question: 'Describe a time you helped a player overcome a challenge.', required: true, order: 2 },
    ],
  },
  {
    id: 'a2',
    title: 'Leadership Style Assessment',
    questions: [
      { id: 'q3', type: 'multiple-choice', question: 'How do you prefer to make decisions?', options: [
        { id: 'opt1', text: 'Independently' },
        { id: 'opt2', text: 'With team input' },
        { id: 'opt3', text: 'Based on data' },
        { id: 'opt4', text: 'Based on intuition' },
      ], required: true, order: 1 },
      { id: 'q4', type: 'free-text', question: 'Share an example of leading under pressure.', required: true, order: 2 },
    ],
  },
];

export const AssessmentLibrary: React.FC = () => {
  const [assessments, setAssessments] = useState<Assessment[]>(mockAssessments);
  const [selectedAssessment, setSelectedAssessment] = useState<Assessment | null>(null);
  const [candidateEmails, setCandidateEmails] = useState<string[]>([]);
  const [candidateInput, setCandidateInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const [sendStatus, setSendStatus] = useState<string | null>(null);
  // For create assessment (simplified)
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [newQuestions, setNewQuestions] = useState<AssessmentQuestion[]>([]);
  const [generating, setGenerating] = useState(false);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  // Handlers for create assessment

  // Simulate AI question generation for the topic
  const handleGenerateQuestions = async () => {
    if (!newTopic.trim()) return;
    setGenerating(true);
    // Simulate AI: generate 1 MC and 1 free-text for the topic
    const generated: AssessmentQuestion[] = [
      {
        id: `q${Date.now()}1`,
        type: 'multiple-choice',
        question: `Based on ${newTopic}, which approach best describes your preference?`,
        options: [
          { id: 'opt1', text: 'Approach A: Structured and systematic' },
          { id: 'opt2', text: 'Approach B: Flexible and adaptive' },
          { id: 'opt3', text: 'Approach C: Collaborative and inclusive' },
          { id: 'opt4', text: 'Approach D: Direct and decisive' },
        ],
        required: true,
        order: 1,
      },
      {
        id: `q${Date.now()}2`,
        type: 'free-text',
        question: `Please describe your experience and approach related to ${newTopic}. Include specific examples if possible.`,
        required: true,
        order: 2,
      },
    ];
    // Simulate delay
    setTimeout(() => {
      setNewQuestions(generated);
      setGenerating(false);
    }, 1200);
  };

  const handleSaveAssessment = () => {
    if (!newTitle.trim() || newQuestions.length === 0) return;
    setAssessments([
      ...assessments,
      {
        id: `a${Date.now()}`,
        title: newTitle,
        questions: newQuestions,
      },
    ]);
    setShowCreate(false);
    setNewTitle('');
    setNewTopic('');
    setNewQuestions([]);
  };

  // Dropdown for questions
  const toggleExpand = (id: string) => {
    setExpandedIds(expandedIds.includes(id)
      ? expandedIds.filter(eid => eid !== id)
      : [...expandedIds, id]);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <FileText className="w-6 h-6" />
          Assessment Library
        </h2>
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold"
          onClick={() => setShowCreate(!showCreate)}
        >
          {showCreate ? 'Cancel' : 'Create Assessment'}
        </button>
      </div>

      {showCreate && (
        <div className="mb-8 p-4 border border-blue-200 rounded-lg bg-blue-50">
          <h3 className="text-lg font-semibold mb-2">Create New Assessment</h3>
          <input
            type="text"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            placeholder="Assessment Title"
            className="mb-2 px-3 py-2 border border-gray-300 rounded w-full"
          />
          <input
            type="text"
            value={newTopic}
            onChange={e => setNewTopic(e.target.value)}
            placeholder="Assessment Topic or Goal (e.g. leadership, communication)"
            className="mb-2 px-3 py-2 border border-gray-300 rounded w-full"
          />
          <button
            className="mb-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-semibold"
            onClick={handleGenerateQuestions}
            disabled={!newTopic.trim() || generating}
          >
            {generating ? 'Generating...' : 'Generate Questions with AI'}
          </button>
          <ul className="mb-2">
            {newQuestions.map((q, idx) => (
              <li key={q.id} className="mb-1 text-sm">
                {idx+1}. {q.question} <span className="text-gray-400">({q.type})</span>
              </li>
            ))}
          </ul>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold"
            onClick={handleSaveAssessment}
            disabled={!newTitle.trim() || newQuestions.length === 0}
          >
            Save Assessment
          </button>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Available Assessments</h3>
        <ul className="space-y-2">
          {assessments.map(a => (
            <li key={a.id} className={`p-3 rounded border flex flex-col gap-2 ${selectedAssessment?.id === a.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-gray-50'}`}>
              <div className="flex items-center justify-between">
                <span className="font-medium">{a.title}</span>
                <div className="flex gap-2">
                  <button
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                    onClick={() => setSelectedAssessment(a)}
                  >
                    {selectedAssessment?.id === a.id ? 'Selected' : 'Select'}
                  </button>
                  <button
                    className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                    onClick={() => toggleExpand(a.id)}
                  >
                    {expandedIds.includes(a.id) ? 'Hide Questions' : 'Show Questions'}
                  </button>
                </div>
              </div>
              {expandedIds.includes(a.id) && (
                <ul className="mt-2 ml-4 list-disc text-sm">
                  {a.questions.map((q, idx) => (
                    <li key={q.id}>
                      <span className="font-semibold">Q{idx+1}:</span> {q.question} <span className="text-gray-400">({q.type})</span>
                      {q.type === 'multiple-choice' && q.options && (
                        <ul className="ml-6 list-circle text-xs text-gray-600">
                          {q.options.map(opt => (
                            <li key={opt.id}>{opt.text}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>

      {selectedAssessment && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Send Assessment to Candidates</h3>
          <div className="mb-2">
            <div className="flex flex-wrap gap-2 mb-2">
              {candidateEmails.map((email, idx) => (
                <span key={idx} className="inline-flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                  {email}
                  <button
                    className="ml-1 text-blue-500 hover:text-red-500"
                    onClick={() => setCandidateEmails(candidateEmails.filter((e, i) => i !== idx))}
                    title="Remove"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <input
              ref={inputRef}
              type="text"
              value={candidateInput}
              onChange={e => setCandidateInput(e.target.value)}
              onKeyDown={e => {
                if ((e.key === 'Enter' || e.key === ',' || e.key === 'Tab') && candidateInput.trim()) {
                  e.preventDefault();
                  const emails = candidateInput.split(',').map(em => em.trim()).filter(Boolean);
                  setCandidateEmails([...candidateEmails, ...emails]);
                  setCandidateInput('');
                } else if (e.key === 'Backspace' && !candidateInput && candidateEmails.length > 0) {
                  setCandidateEmails(candidateEmails.slice(0, -1));
                }
              }}
              placeholder="Enter candidate emails, press Enter or comma to add"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
            />
          </div>
          <button
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 font-semibold w-full"
            onClick={() => {
              setSendStatus('Assessment sent!');
              setTimeout(() => setSendStatus(null), 2000);
            }}
            disabled={candidateEmails.length === 0}
          >
            Send Assessment
          </button>
          {sendStatus && <div className="mt-2 text-green-600">{sendStatus}</div>}
        </div>
      )}
    </div>
  );
};

