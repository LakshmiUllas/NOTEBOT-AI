import React, { useState } from 'react';
import { Subject, Chapter } from '../types';
import { saveSubject, fileToBase64 } from '../services/db';
import { Button } from './ui/Button';

interface AdminPanelProps {
  subjects: Subject[];
  onUpdate: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ subjects, onUpdate }) => {
  const [newSubjectName, setNewSubjectName] = useState('');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [newChapterTitle, setNewChapterTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubjectName.trim()) return;

    const newSubject: Subject = {
      id: crypto.randomUUID(),
      name: newSubjectName.trim(),
      chapters: []
    };

    try {
      await saveSubject(newSubject);
      setNewSubjectName('');
      onUpdate();
    } catch (err) {
      setError("Failed to save subject.");
    }
  };

  const handleAddChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubjectId || !newChapterTitle.trim() || !selectedFile) {
      setError("Please fill all fields and select a PDF.");
      return;
    }

    if (selectedFile.type !== 'application/pdf') {
      setError("Only PDF files are allowed.");
      return;
    }

    // Limit file size to 10MB to prevent crashing IDB or browser memory
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size too large. Please upload files smaller than 10MB.");
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      const subject = subjects.find(s => s.id === selectedSubjectId);
      if (!subject) throw new Error("Subject not found");

      const base64Data = await fileToBase64(selectedFile);

      const newChapter: Chapter = {
        id: crypto.randomUUID(),
        title: newChapterTitle.trim(),
        fileName: selectedFile.name,
        pdfData: base64Data
      };

      const updatedSubject = {
        ...subject,
        chapters: [...subject.chapters, newChapter]
      };

      await saveSubject(updatedSubject);
      
      setNewChapterTitle('');
      setSelectedFile(null);
      // Reset file input
      const fileInput = document.getElementById('file-upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      
      onUpdate();
      alert("Chapter uploaded successfully!");
    } catch (err) {
      console.error(err);
      setError("Failed to upload chapter.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 animate-fade-in">
      <div className="glass-card rounded-xl p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span className="bg-indigo-100 text-indigo-600 rounded-lg p-1.5 w-8 h-8 flex items-center justify-center text-sm">1</span>
          Create New Subject
        </h2>
        <form onSubmit={handleAddSubject} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject Name</label>
            <input
              type="text"
              value={newSubjectName}
              onChange={(e) => setNewSubjectName(e.target.value)}
              placeholder="e.g. Biology, Physics, History"
              className="w-full rounded-lg border-gray-300 border px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white/50 backdrop-blur-sm"
            />
          </div>
          <Button type="submit" disabled={!newSubjectName.trim()}>
            Create Subject
          </Button>
        </form>
      </div>

      <div className="glass-card rounded-xl p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
           <span className="bg-indigo-100 text-indigo-600 rounded-lg p-1.5 w-8 h-8 flex items-center justify-center text-sm">2</span>
           Add Chapter Notes
        </h2>
        <form onSubmit={handleAddChapter} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Subject</label>
              <select
                value={selectedSubjectId}
                onChange={(e) => setSelectedSubjectId(e.target.value)}
                className="w-full rounded-lg border-gray-300 border px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white/50 backdrop-blur-sm"
              >
                <option value="">-- Select Subject --</option>
                {subjects.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Chapter Title</label>
              <input
                type="text"
                value={newChapterTitle}
                onChange={(e) => setNewChapterTitle(e.target.value)}
                placeholder="e.g. Chapter 1: The Cell"
                className="w-full rounded-lg border-gray-300 border px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white/50 backdrop-blur-sm"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload PDF Notes</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary transition-colors cursor-pointer relative bg-white/30 backdrop-blur-sm">
              <input
                id="file-upload"
                name="file-upload"
                type="file"
                accept=".pdf"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              />
              <div className="space-y-1 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex text-sm text-gray-600 justify-center">
                  <span className="relative rounded-md bg-white font-medium text-primary hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                    {selectedFile ? selectedFile.name : "Upload a file"}
                  </span>
                </div>
                <p className="text-xs text-gray-500">PDF up to 10MB</p>
              </div>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-200 backdrop-blur-sm">
              {error}
            </div>
          )}

          <div className="flex justify-end">
            <Button type="submit" isLoading={isUploading} disabled={isUploading}>
              Upload & Save Chapter
            </Button>
          </div>
        </form>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4 px-1">Existing Library</h2>
        <div className="grid gap-4">
          {subjects.length === 0 && <p className="text-gray-500 italic px-1">No subjects added yet.</p>}
          {subjects.map(subject => (
            <div key={subject.id} className="glass-card p-4 rounded-lg">
              <h3 className="font-semibold text-lg text-primary">{subject.name}</h3>
              <div className="mt-2 pl-4 border-l-2 border-indigo-200 space-y-2">
                {subject.chapters.length === 0 && <p className="text-sm text-gray-400">No chapters yet.</p>}
                {subject.chapters.map(chapter => (
                  <div key={chapter.id} className="flex justify-between items-center text-sm">
                    <span className="text-gray-700 font-medium">{chapter.title}</span>
                    <span className="text-gray-500 text-xs bg-white/50 px-2 py-1 rounded border border-white/40">{chapter.fileName}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};