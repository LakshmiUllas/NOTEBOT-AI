import React, { useState } from 'react';
import { Subject, Chapter } from '../types';
import { ChatInterface } from './ChatInterface';

interface UserPanelProps {
  subjects: Subject[];
}

export const UserPanel: React.FC<UserPanelProps> = ({ subjects }) => {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);

  if (selectedSubject && selectedChapter) {
    return (
      <ChatInterface
        subject={selectedSubject}
        chapter={selectedChapter}
        onBack={() => setSelectedChapter(null)}
      />
    );
  }

  return (
    <div className="flex h-full">
      {/* Sidebar / Subject List with Glass Effect */}
      <div className="w-full md:w-1/3 lg:w-1/4 bg-white/60 backdrop-blur-lg border-r border-white/40 overflow-y-auto">
        <div className="p-6 border-b border-white/30">
          <h2 className="text-xl font-bold text-gray-800">Subjects</h2>
          <p className="text-sm text-gray-600 mt-1">Choose a subject to study</p>
        </div>
        <div className="p-3 space-y-1">
          {subjects.length === 0 && (
             <div className="p-4 text-center text-gray-500 italic">
               No subjects available. Ask Admin to upload notes.
             </div>
          )}
          {subjects.map(subject => (
            <button
              key={subject.id}
              onClick={() => {
                setSelectedSubject(subject);
                setSelectedChapter(null);
              }}
              className={`w-full text-left px-4 py-3 rounded-xl mb-1 transition-all duration-200 ${
                selectedSubject?.id === subject.id
                  ? 'bg-indigo-600 text-white shadow-md transform scale-[1.02]'
                  : 'text-gray-700 hover:bg-white/50 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{subject.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  selectedSubject?.id === subject.id ? 'bg-indigo-500 text-indigo-100' : 'bg-gray-200/60 text-gray-600'
                }`}>
                  {subject.chapters.length}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content / Chapter List */}
      <div className="flex-1 overflow-y-auto">
        {!selectedSubject ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <div className="glass-card p-8 rounded-full mb-6">
              <svg className="w-16 h-16 opacity-40 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <p className="text-xl font-medium bg-white/60 px-6 py-2 rounded-full backdrop-blur-sm shadow-sm">Select a subject from the sidebar</p>
          </div>
        ) : (
          <div className="p-8 max-w-5xl mx-auto animate-fade-in">
            <div className="mb-8 p-6 glass-card rounded-2xl">
              <h1 className="text-3xl font-bold text-gray-900">{selectedSubject.name}</h1>
              <p className="text-gray-600 mt-2">Select a chapter to start your AI study session.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {selectedSubject.chapters.length === 0 && (
                <div className="col-span-full bg-white/60 backdrop-blur-md p-8 rounded-xl shadow-sm border border-dashed border-gray-400 text-center text-gray-500">
                  No chapters uploaded for this subject yet.
                </div>
              )}
              {selectedSubject.chapters.map(chapter => (
                <button
                  key={chapter.id}
                  onClick={() => setSelectedChapter(chapter)}
                  className="group glass-card p-6 rounded-xl hover:bg-white/95 hover:shadow-lg hover:border-indigo-200 transition-all text-left flex flex-col h-full transform hover:-translate-y-1 duration-200"
                >
                  <div className="flex-1">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">{chapter.title}</h3>
                    <p className="text-sm text-gray-500 truncate">{chapter.fileName}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center text-sm text-primary font-bold opacity-70 group-hover:opacity-100 transition-opacity">
                    Start Learning <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};