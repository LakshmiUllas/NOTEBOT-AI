import React, { useState, useEffect } from 'react';
import { ViewMode, Subject } from './types';
import { getSubjects } from './services/db';
import { AdminPanel } from './components/AdminPanel';
import { UserPanel } from './components/UserPanel';
import { LandingPage } from './components/LandingPage';
import { LoginModal } from './components/LoginModal';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'app'>('home');
  const [viewMode, setViewMode] = useState<ViewMode>('user');
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Auth states
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  const fetchSubjects = async () => {
    try {
      const data = await getSubjects();
      setSubjects(data);
    } catch (error) {
      console.error("Failed to fetch subjects", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  // Centralized handler for switching views with Auth check
  const handleViewRequest = (targetMode: ViewMode) => {
    if (targetMode === 'admin' && !isAdminAuthenticated) {
      setShowAuthModal(true);
    } else {
      setViewMode(targetMode);
      setCurrentPage('app');
    }
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    setShowAuthModal(false);
    setViewMode('admin');
    setCurrentPage('app');
  };

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-white/50 backdrop-blur-sm">
        <div className="flex flex-col items-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading NoteBot...</p>
        </div>
      </div>
    );
  }

  // Routing Logic
  if (currentPage === 'home') {
    return (
      <>
        <LandingPage 
          onEnter={handleViewRequest} 
        />
        <LoginModal 
          isOpen={showAuthModal} 
          onClose={() => setShowAuthModal(false)}
          onLogin={handleAdminLoginSuccess}
        />
      </>
    );
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Navbar with Glassmorphism */}
      <header className="glass z-20 shadow-sm border-b border-white/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div 
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => setCurrentPage('home')}
            >
              <div className="bg-primary/90 rounded-lg p-1.5 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-sky-600 drop-shadow-sm leading-none">
                  NoteBot AI
                </span>
                <span className="text-[0.6rem] font-bold text-indigo-600 uppercase tracking-widest leading-none mt-0.5">
                  By Sreelakshmi
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-white/60 backdrop-blur-md rounded-lg p-1 flex items-center border border-white/40 shadow-inner">
                <button
                  onClick={() => handleViewRequest('user')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                    viewMode === 'user'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Student View
                </button>
                <button
                  onClick={() => handleViewRequest('admin')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                    viewMode === 'admin'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Admin View
                </button>
              </div>
              <button 
                onClick={() => setCurrentPage('home')}
                className="text-gray-500 hover:text-indigo-600 transition-colors ml-2 bg-white/50 p-2 rounded-full hover:bg-white"
                title="Back to Home"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden relative">
        {viewMode === 'admin' ? (
          <div className="h-full overflow-y-auto">
             <AdminPanel subjects={subjects} onUpdate={fetchSubjects} />
          </div>
        ) : (
          <UserPanel subjects={subjects} />
        )}
      </main>
      
      {/* Auth Modal (can be triggered from navbar) */}
      <LoginModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        onLogin={handleAdminLoginSuccess}
      />
    </div>
  );
};

export default App;