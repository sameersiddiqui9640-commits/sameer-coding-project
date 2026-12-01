# 🚀 StudyMitra AI — The Ultimate AI College Student Assistant

> An all-in-one, production-ready education platform designed specifically for college students to manage assignments, generate smart notes, analyze PDFs, prepare for exams, practice MCQs, and solve academic doubts instantly.

---

## ✨ Key Features

* **🎓 Student Dashboard:** Live metrics tracking saved notes, pending assignments, daily study goals, and recent activity history.
* **📝 Assignment Solver:** Step-by-step solutions with bilingual support (Hindi & English), structured outlines, and verification flags.
* **📚 Smart Notes Generator:** Instant chapter-wise revision notes, important definitions, and formulas tailored for B.Tech, BCA, and university semesters.
* **📖 PDF Study Assistant:** Upload textbook chapters or lecture PDFs to extract text, summarize chapters, and generate key Q&As.
* **🤖 AI Doubt Solver:** Interactive doubt clearing for coding, math, and engineering subjects with step-by-step logic breakdown.
* **🎯 MCQ Quiz Generator:** Randomized practice tests with instant feedback and score performance tracking.
* **📅 Exam Study Planner:** Built-in task manager and exam countdown revision planner.
* **🎨 Modern UI/UX:** Professional blue, purple, and dark/light theme support built with React and Tailwind CSS.

---

## 🏗️ Tech Stack

* **Frontend:** React.js, Tailwind CSS, Lucide Icons, Axios
* **Backend:** Python FastAPI, Pydantic, SQLAlchemy ORM
* **Database:** SQLite
* **Document Processing:** pdfplumber / PyPDF2

---

## 📂 Project Directory Structure

```text
studymitra-ai/
├── backend/
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── main.py
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── index.css
    │   └── components/
    │       ├── Dashboard.jsx
    │       ├── AssignmentSolver.jsx
    │       ├── NotesGenerator.jsx
    │       ├── PdfAssistant.jsx
    │       ├── DoubtSolver.jsx
    │       ├── QuizGenerator.jsx
    │       └── StudyPlanner.jsx
    ├── package.json
    └── tailwind.config.js
