# ResolveX – Smart Complaint Routing System

ResolveX is a futuristic smart city complaint management platform powered by AI. It allows citizens to submit complaints via text, voice, or images, while an agentic AI system automatically categorizes, prioritizes, verifies, and routes them to the appropriate government departments in real time.

## 🚀 Key Features
- **Multimodal Submission:** Submit issues via Text, Voice, or Photos.
- **AI Intelligence:** Urgency detection, sentiment analysis, and automated summarization using OpenAI/Gemini.
- **Smart Routing Engine:** Automatic assignment to Municipality, Electricity, Police, or Health departments.
- **Real-Time Tracking:** Live updates via Socket.IO and interactive city heatmaps.
- **Fraud Verification:** AI-based image verification to prevent spam and deepfakes.
- **Admin Command Center:** High-level analytics and predictive governance dashboards.

## 🛠 Technology Stack
- **Frontend:** Next.js 15+, React 19, Tailwind CSS v4, Framer Motion, Recharts.
- **Backend:** Node.js, Express.js, MongoDB, Socket.IO.
- **AI:** OpenAI API / Google Gemini API.
- **UI Components:** Shadcn/UI (Custom styled), Lucide React Icons.

## 📦 Project Structure
```text
ResolveX/
├── frontend/           # Next.js Application
│   ├── src/app/        # Pages (Dashboard, Submit, Login, etc.)
│   ├── src/components/ # UI Components (Landing, Dashboard, Sidebar)
│   └── src/lib/        # Utilities
└── backend/            # Express.js Server
    ├── models/         # MongoDB Schemas
    ├── controllers/    # API Logic
    ├── routes/         # Express Routes
    └── middleware/     # Auth & Protection
```

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- API Keys for OpenAI/Gemini (Optional for dev)

### Backend Setup
1. Navigate to `backend/`
2. Create a `.env` file (see `.env.example`)
3. Install dependencies: `npm install`
4. Start development server: `npm run dev`

### Frontend Setup
1. Navigate to `frontend/`
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000)

## 🔮 Roadmap
- [ ] Blockchain Audit Trail for complaint transparency.
- [ ] WhatsApp Bot integration for reporting.
- [ ] Offline-first mode for low-connectivity areas.
- [ ] Voice-emotion detection to prioritize distressed citizens.

## 🏆 Hackathon Notes
This project is designed to "WOW" judges with its premium futuristic UI, real-time feedback loops, and advanced AI integration placeholders.
