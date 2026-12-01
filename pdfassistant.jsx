import React, { useState } from 'react';
import axios from 'axios';
import { BookOpen, Upload, FileCheck } from 'lucide-react';

export default function PdfAssistant() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await axios.post('http://localhost:8000/api/pdf/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setData(res.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center space-x-2">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          <span>PDF Study Material Analyzer & Reader</span>
        </h3>
        <form onSubmit={handleUpload} className="space-y-6">
          <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-8 text-center bg-slate-50 dark:bg-slate-800/50">
            <Upload className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Upload textbook chapter or lecture notes (PDF)</p>
            <input type="file" accept=".pdf" onChange={e => setFile(e.target.files[0])} className="mx-auto text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-600 hover:file:bg-purple-100" />
          </div>
          <button type="submit" disabled={loading || !file} className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold shadow-lg hover:opacity-95 transition-all flex items-center justify-center space-x-2">
            <FileCheck className="w-5 h-5" />
            <span>{loading ? 'Analyzing PDF Content...' : 'Analyze & Summarize PDF'}</span>
          </button>
        </form>
      </div>

      {data && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h4 className="font-bold text-xl text-slate-900 dark:text-white">Analysis Result: {data.filename}</h4>
          <p className="text-slate-700 dark:text-slate-300 font-medium">{data.summary}</p>
          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-600 dark:text-slate-400 max-h-40 overflow-y-auto">{data.extracted_preview}</div>
        </div>
      )}
    </div>
  );
}
