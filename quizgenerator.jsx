import React, { useState } from 'react';
import { Award, CheckCircle, RefreshCw } from 'lucide-react';

export default function QuizGenerator() {
  const [subject, setSubject] = useState('Operating Systems');
  const [started, setStarted] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const question = {
    question: "Which of the following scheduling algorithms is non-preemptive?",
    options: ["Round Robin", "Shortest Job First (Non-preemptive)", "Priority (Preemptive)", "Multilevel Queue"],
    answer: 1
  };

  const handleStart = () => { setStarted(true); setSubmitted(false); setSelectedOption(null); };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center space-x-2">
          <Award className="w-5 h-5 text-purple-600" />
          <span>MCQ Quiz Practice Test & Performance Tracker</span>
        </h3>
        {!started ? (
          <div className="space-y-6 text-center py-8">
            <p className="text-slate-600 dark:text-slate-400">Generate randomized MCQ practice tests tailored to university semester exams.</p>
            <select value={subject} onChange={e => setSubject(e.target.value)} className="w-full max-w-md mx-auto px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-purple-600 outline-none">
              <option>Operating Systems</option>
              <option>Data Structures & Algorithms</option>
              <option>Database Management Systems</option>
            </select>
            <button onClick={handleStart} className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg hover:opacity-95 transition-all">Start Practice Quiz</button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b pb-4 border-slate-200 dark:border-slate-800">
              <span className="font-bold text-sm text-purple-600">Subject: {subject}</span>
              <span className="text-xs text-slate-400">Question 1 of 5</span>
            </div>
            <h4 className="font-bold text-lg text-slate-900 dark:text-white">{question.question}</h4>
            <div className="space-y-3">
              {question.options.map((opt, idx) => (
                <button key={idx} onClick={() => setSelectedOption(idx)} className={`w-full text-left p-4 rounded-xl border transition-all ${selectedOption === idx ? 'border-purple-600 bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-300 font-semibold' : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>
                  {opt}
                </button>
              ))}
            </div>
            <div className="flex justify-between pt-4">
              <button onClick={() => setStarted(false)} className="px-6 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-semibold">Exit Quiz</button>
              <button onClick={() => setSubmitted(true)} disabled={selectedOption === null} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow hover:opacity-95 transition-all disabled:opacity-50">Submit Answer</button>
            </div>
            {submitted && (
              <div className={`p-4 rounded-xl border flex items-center space-x-3 ${selectedOption === question.answer ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 text-emerald-700 dark:text-emerald-300' : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 text-rose-700 dark:text-rose-300'}`}>
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-medium">{selectedOption === question.answer ? 'Correct! Well done.' : 'Incorrect. The correct answer is: ' + question.options[question.answer]}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
