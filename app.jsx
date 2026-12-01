import React, { useState } from 'react';
import { LayoutDashboard, CheckSquare, FileText, BookOpen, BrainCircuit, Award, Calendar, Sparkles, Moon, Sun, Globe } from 'lucide-react';
import Dashboard from './components/Dashboard';
import AssignmentSolver from './components/AssignmentSolver';
import NotesGenerator from './components/NotesGenerator';
import PdfAssistant from './components/PdfAssistant';
import DoubtSolver from './components/DoubtSolver';
import QuizGenerator from './components/QuizGenerator';
import StudyPlanner from './components/StudyPlanner';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState('EN');

  return (
    <div className={`${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'} min-h-screen flex font-sans transition-colors duration-200`}>
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shadow-xl">
        <div className="p-6 flex items-center space-x-3 border-b border-slate-800">
          <div className="bg-gradient-to-tr from-blue-600 to-purple-600 p-2 rounded-xl text-white shadow-lg">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white tracking-wide">StudyMitra <span className="text-purple-400">AI</span></h1>
            <p className="text-xs text-slate-400">College Student Assistant</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'assignment', label: 'Assignment Solver', icon: CheckSquare },
            { id: 'notes', label: 'Smart Notes', icon: FileText },
            { id: 'pdf', label: 'PDF Assistant', icon: BookOpen },
            { id: 'doubts', label: 'AI Doubt Solver', icon: BrainCircuit },
            { id: 'quiz', label: 'MCQ Quiz Generator', icon: Award },
            { id: 'planner', label: 'Exam Study Planner', icon: Calendar },
          ].map(item => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium transition-all ${
                  active 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-purple-900/30' 
                    : 'hover:bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 flex items-center justify-between">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
          </button>
          <button 
            onClick={() => setLang(lang === 'EN' ? 'HI' : 'EN')}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
          >
            <Globe className="w-4 h-4 text-purple-400" />
            <span>{lang === 'EN' ? 'हिंदी' : 'English'}</span>
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 px-8 flex items-center justify-between bg-white dark:bg-slate-900 sticky top-0 z-10 shadow-sm">
          <h2 className="text-xl font-bold capitalize text-slate-900 dark:text-white">
            {activeTab === 'dashboard' ? 'Student Overview' : activeTab.replace('-', ' ')}
          </h2>
          <div className="flex items-center space-x-4">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
              B.Tech CSE • Sem 6 {lang === 'HI' ? '(हिन्दी सक्रिय)' : ''}
            </span>
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center text-white font-bold text-sm justify-center shadow">
              SM
            </div>
          </div>
        </header>

        <div className="p-8 flex-1">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'assignment' && <AssignmentSolver />}
          {activeTab === 'notes' && <NotesGenerator />}
          {activeTab === 'pdf' && <PdfAssistant />}
          {activeTab === 'doubts' && <DoubtSolver />}
          {activeTab === 'quiz' && <QuizGenerator />}
          {activeTab === 'planner' && <StudyPlanner />}
        </div>
      </main>
    </div>
  );
}
