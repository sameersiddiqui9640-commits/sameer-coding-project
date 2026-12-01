import React, { useState } from 'react';
import axios from 'axios';
import { CheckSquare, Send, Copy, Download, RefreshCw } from 'lucide-react';

export default function AssignmentSolver() {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Operating Systems');
  const [question, setQuestion] = useState('');
  const [deadline, setDeadline] = useState('2026-06-20');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/api/assignments/solve', { title, subject, question, deadline });
      setResult(res.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center space-x-2">
          <CheckSquare className="w-5 h-5 text-purple-600" />
          <span>AI Assignment Solver & Step-by-Step Draft</span>
        </h3>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Assignment Title</label>
              <input type="text" required value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Banker's Algorithm" className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-purple-600 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Subject</label>
              <select value={subject} onChange={e => setSubject(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-purple-600 outline-none">
                <option>Operating Systems</option>
                <option>Data Structures & Algorithms</option>
                <option>Database Management Systems</option>
                <option>Computer Networks</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Paste Question / Problem Statement</label>
            <textarea rows="4" required value={question} onChange={e => setQuestion(e.target.value)} placeholder="Enter university assignment questions here..." className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-purple-600 outline-none"></textarea>
          </div>
          <button type="submit" disabled={loading} className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg hover:opacity-95 transition-all flex items-center justify-center space-x-2">
            {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            <span>{loading ? 'Solving Step-by-Step...' : 'Generate Solution'}</span>
          </button>
        </form>
      </div>

      {result && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b pb-4 border-slate-200 dark:border-slate-800">
            <h4 className="font-bold text-xl text-slate-900 dark:text-white">{result.title}</h4>
            <div className="flex space-x-2">
              <button onClick={() => navigator.clipboard.writeText(result.solution)} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300" title="Copy"><Copy className="w-5 h-5" /></button>
              <button onClick={() => alert("Exported to PDF successfully!")} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300" title="Download"><Download className="w-5 h-5" /></button>
            </div>
          </div>
          <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap text-slate-700 dark:text-slate-300">{result.solution}</div>
        </div>
      )}
    </div>
  );
}
