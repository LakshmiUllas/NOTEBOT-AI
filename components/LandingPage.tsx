import React from 'react';
import { Button } from './ui/Button';

interface LandingPageProps {
  onEnter: (mode: 'user' | 'admin') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  return (
    <div className="min-h-screen flex flex-col overflow-y-auto">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
            <div className="bg-indigo-600/90 rounded-lg p-1.5 shadow-sm">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900 tracking-tight leading-none">NoteBot AI</span>
              <span className="text-[0.6rem] font-bold text-indigo-600 uppercase tracking-widest leading-none mt-0.5">By Sreelakshmi</span>
            </div>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
            <button onClick={() => {
              const el = document.getElementById('features');
              el?.scrollIntoView({ behavior: 'smooth' });
            }} className="hover:text-indigo-600 transition-colors">Features</button>
            <button onClick={() => {
              const el = document.getElementById('how-it-works');
              el?.scrollIntoView({ behavior: 'smooth' });
            }} className="hover:text-indigo-600 transition-colors">How it works</button>
          </div>
          <div>
            <Button onClick={() => onEnter('user')} variant="ghost" className="mr-2 hover:bg-white/50">Log in</Button>
            <Button onClick={() => onEnter('user')}>Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <div className="max-w-4xl text-center space-y-8 animate-fade-in-up">
          <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-100/80 text-indigo-700 text-sm font-medium mb-4 border border-indigo-200 backdrop-blur-sm">
            ✨ Your AI-powered study companion
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight drop-shadow-sm">
            Turn your study notes into an <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">intelligent tutor</span>.
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Upload your PDF chapters and chat with them instantly. NoteBot AI helps you prepare for exams, understand complex topics, and study smarter in a focused environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <button 
              onClick={() => onEnter('user')}
              className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
            >
              Start Studying Now
            </button>
            <button 
              onClick={() => onEnter('admin')}
              className="px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-700 border border-white/40 rounded-2xl font-bold text-lg hover:bg-white hover:border-white transition-all shadow-sm"
            >
              Upload Content (Admin)
            </button>
          </div>
        </div>

        {/* Features */}
        <div id="features" className="w-full max-w-7xl mx-auto pt-32 pb-12">
           <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">Why use NoteBot AI?</h2>
              <p className="text-gray-600 mt-2 font-medium">Everything you need to master your subjects</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
            <div className="p-8 glass-card rounded-2xl hover:scale-[1.02] transition-transform duration-300">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Upload PDFs</h3>
              <p className="text-gray-600 leading-relaxed">Simply upload your chapter notes. We handle the processing securely in your browser.</p>
            </div>
            
            <div className="p-8 glass-card rounded-2xl hover:scale-[1.02] transition-transform duration-300">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Ask Anything</h3>
              <p className="text-gray-600 leading-relaxed">Chat with your notes naturally. Ask for summaries, definitions, or generate quiz questions.</p>
            </div>
            
            <div className="p-8 glass-card rounded-2xl hover:scale-[1.02] transition-transform duration-300">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Strict Grounding</h3>
              <p className="text-gray-600 leading-relaxed">Our AI strictly adheres to the content you provide in the PDF, ensuring accurate answers.</p>
            </div>
          </div>
        </div>
        
        {/* How It Works */}
        <div id="how-it-works" className="w-full py-24 bg-white/40 backdrop-blur-md border-y border-white/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">How it works</h2>
              <p className="text-gray-600 mt-2">Three simple steps to smarter studying</p>
            </div>
            
            <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-0 md:space-x-8">
               <div className="flex flex-col items-center text-center max-w-xs">
                 <div className="w-16 h-16 rounded-full bg-white/80 border-2 border-indigo-100 flex items-center justify-center text-2xl font-bold text-indigo-600 mb-4 shadow-sm backdrop-blur-sm">1</div>
                 <h4 className="font-bold text-gray-900 mb-2">Admin Uploads Notes</h4>
                 <p className="text-gray-600 text-sm">Teachers or admins create subjects and upload PDF chapters.</p>
               </div>
               <div className="hidden md:block w-24 h-1 bg-gray-300/50"></div>
               <div className="flex flex-col items-center text-center max-w-xs">
                 <div className="w-16 h-16 rounded-full bg-white/80 border-2 border-indigo-100 flex items-center justify-center text-2xl font-bold text-indigo-600 mb-4 shadow-sm backdrop-blur-sm">2</div>
                 <h4 className="font-bold text-gray-900 mb-2">Select Your Chapter</h4>
                 <p className="text-gray-600 text-sm">Students browse the library and pick the specific chapter they want to study.</p>
               </div>
               <div className="hidden md:block w-24 h-1 bg-gray-300/50"></div>
               <div className="flex flex-col items-center text-center max-w-xs">
                 <div className="w-16 h-16 rounded-full bg-white/80 border-2 border-indigo-100 flex items-center justify-center text-2xl font-bold text-indigo-600 mb-4 shadow-sm backdrop-blur-sm">3</div>
                 <h4 className="font-bold text-gray-900 mb-2">Start Chatting</h4>
                 <p className="text-gray-600 text-sm">Ask questions and get instant, context-aware answers from the AI.</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-white/60 backdrop-blur-lg py-8 border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} NoteBot AI. Empowering students everywhere.</p>
        </div>
      </footer>
    </div>
  );
};