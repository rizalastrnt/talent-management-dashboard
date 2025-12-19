# Talent Management Dashboard & Assessment System

A comprehensive AI-powered talent management system for evaluating basketball coaching competencies with full transparency and trust features.

## 🎯 Two Prototypes

### 1. Talent Management Dashboard (Admin)
**Login**: `admin@example.com`  
**Features**:
- Secure login authentication
- **AI Content Assessment Creation**
  - Create multiple-choice questions (preference-based, no correct/incorrect answers)
  - Create free-text questions
  - **Integrated GenAI support** for generating, editing, and evaluating questions
  - AI question generation by topic
- **Candidate List Management**
  - View 10 candidates with AI-generated scores
  - Readiness status: "Ready", "Ready in 12 Months", "Not Ready"
  - Coaching suitability score (1-5)
  - AI recommendations
  - **Full transparency breakdowns** for each candidate

### 2. Talent Assessment Module (Talent)
**Login**: `talent@example.com`  
**Features**:
- Interactive assessment interface
- Multiple-choice and free-text questions
- Progress tracking
- **AI-Powered Scoring & Transparency**
  - Coaching competency score (1-5)
  - Coaching suitability score (1-5)
  - AI confidence percentage
  - **Comprehensive transparency features**:
    - Evaluation rationale
    - Key response highlights
    - Strengths identification
    - Growth areas
    - Response pattern analysis
    - Detailed scoring rubric

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173`

### Build

```bash
npm run build
```

## 🔐 Demo Credentials

- **Admin Dashboard**: 
  - Email: `admin@example.com`
  - Password: (any)
  
- **Talent Assessment**:
  - Email: `talent@example.com`
  - Password: (any)

## ✨ Key Features

### AI Transparency & Trust

1. **Clear Explanations**: Every AI score includes rationale
2. **Key Highlights**: Identified response patterns and notable answers
3. **Strengths & Growth Areas**: Actionable insights
4. **Response Patterns**: How specific answers influenced scoring
5. **Scoring Rubric**: Accessible criteria used by AI
6. **Visual Summaries**: Charts and progress indicators

### Assessment Creation

- Manual question creation
- AI-powered question generation
- Support for multiple-choice and free-text
- Real-time editing and preview
- Question ordering and required flags

### Candidate Evaluation

- Automated AI scoring (1-5 scale)
- Readiness status determination
- Coaching suitability assessment
- Expandable transparency cards
- Search and filter capabilities

### Assessment Taking

- Step-by-step question navigation
- Progress tracking
- Answer validation
- Visual question cards
- Required question indicators

## 📊 AI Scoring Dimensions

The AI evaluates coaching competency across 5 dimensions:

- **Leadership** (25%)
- **Communication** (20%)
- **Strategic Thinking** (20%)
- **Player Development** (20%)
- **Adaptability** (15%)

## 🛠️ Technology Stack

- **React 18** + **TypeScript**
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Vite** for build tooling

## 📁 Project Structure

```
src/
├── components/
│   ├── Dashboard/
│   │   ├── Dashboard.tsx          # Main dashboard
│   │   ├── CandidateCard.tsx      # Candidate list item with transparency
│   │   └── AssessmentCreator.tsx  # Assessment creation interface
│   ├── Assessment/
│   │   ├── AssessmentTaker.tsx    # Assessment taking interface
│   │   └── AssessmentResults.tsx  # Results with AI transparency
│   └── Login/
│       └── Login.tsx              # Authentication
├── services/
│   ├── aiService.ts               # AI question generation & scoring
│   └── authService.ts             # Authentication logic
├── data/
│   └── mockData.ts                # Sample candidates & assessments
├── types/
│   └── index.ts                   # TypeScript definitions
└── App.tsx                        # Main app with routing
```

## 🎨 Design Principles

- **Transparency First**: Every AI decision is explainable
- **Trust & Accountability**: Clear rationale for all scores
- **User Empowerment**: Users understand how they're evaluated
- **Beautiful UX**: Modern, intuitive interface
- **Basketball Focus**: Tailored for coaching competency assessment

## 🔮 Future Enhancements

- Real AI API integration (OpenAI, Anthropic, etc.)
- Backend API connectivity
- Database persistence
- Email invitations for assessments
- Export/PDF report generation
- Advanced analytics dashboard

## 📝 Notes

- Currently uses mock data and simulated AI responses
- AI service can be easily swapped for real API endpoints
- Authentication is simplified for prototype (production would use secure auth)
- All transparency features are fully functional

## 🤝 Purpose

This system empowers talent managers to create transparent, AI-driven assessments for basketball coaching competencies, ensuring all stakeholders (managers and candidates) have clear visibility into how AI scoring and recommendations are determined.

