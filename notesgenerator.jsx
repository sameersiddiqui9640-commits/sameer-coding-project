import React, { useState } from 'react';
import axios from 'axios';
import { FileText, Sparkles, Download, RefreshCw } from 'lucide-react';

export default function NotesGenerator() {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Computer Networks');
  const [semester, setSemester] = useState('Semester 6');
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/api/notes/generate', { title, subject, semester });
      setNote(res.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center space-x-2">
          <FileText className="w-5 h-5 text-blue-600" />
          <span>Smart Revision & Chapter Notes Generator</span>
        </h3>
        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Topic / Chapter</label>
              <input type="text" required value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., TCP/IP Model" className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-blue-600 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Subject</label>
              <input type="text" required value={subject} onChange={e => setSubject(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-blue-600 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Semester</label>
              <input type="text" required value={semester} onChange={e => setSemester(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-blue-600 outline-none" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-lg hover:opacity-95 transition-all flex items-center justify-center space-x-2">
            {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            <span>{loading ? 'Synthesizing Notes...' : 'Generate Smart Notes'}</span>
          </button>
        </form>
      </div>

      {note && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b pb-4 border-slate-200 dark:border-slate-800">
            <h4 className="font-bold text-xl text-slate-900 dark:text-white">{note.title}</h4>
            <button onClick={() => alert("Notes downloaded successfully!")} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300" title="Download"><Download className="w-5 h-5" /></button>
          </div>
          <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap text-slate-700 dark:text-slate-300">{note.content}</div>
        </div>
      )}
    </div>
  );
}
