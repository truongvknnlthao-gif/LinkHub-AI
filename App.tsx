import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { AppState, ThemeType } from './types';
import { INITIAL_PROFILE, INITIAL_LINKS } from './constants';
import { Editor } from './components/Editor';
import { Preview } from './components/Preview';
import * as Icons from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    // Try to load from local storage
    const saved = localStorage.getItem('linkhub_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved state", e);
      }
    }
    return {
      profile: INITIAL_PROFILE,
      links: INITIAL_LINKS,
      theme: ThemeType.MOMO, // Changed default to MOMO for the demo
    };
  });

  const [mobileViewMode, setMobileViewMode] = useState<'editor' | 'preview'>('editor');

  // Persist state to local storage on change
  useEffect(() => {
    localStorage.setItem('linkhub_state', JSON.stringify(state));
  }, [state]);

  return (
    <div className="h-full w-full flex overflow-hidden relative">
      
      {/* Left Panel: Editor (Visible on Desktop, Toggled on Mobile) */}
      <div className={`
        flex-1 h-full border-r border-slate-200 bg-slate-50 transition-transform duration-300 absolute inset-0 z-10 md:relative md:translate-x-0
        ${mobileViewMode === 'preview' ? '-translate-x-full md:translate-x-0' : 'translate-x-0'}
      `}>
        <Editor state={state} setState={setState} />
      </div>

      {/* Right Panel: Preview (Visible on Desktop, Toggled on Mobile) */}
      <div className={`
        flex-1 h-full bg-slate-100 flex items-center justify-center transition-transform duration-300 absolute inset-0 z-10 md:relative md:translate-x-0
        ${mobileViewMode === 'editor' ? 'translate-x-full md:translate-x-0' : 'translate-x-0'}
      `}>
        <Preview state={state} />
      </div>

      {/* Mobile Toggle Button */}
      <div className="md:hidden absolute bottom-6 left-1/2 -translate-x-1/2 z-50 bg-white rounded-full shadow-xl border border-slate-200 p-1 flex">
        <button 
          onClick={() => setMobileViewMode('editor')}
          className={`p-3 rounded-full transition-colors ${mobileViewMode === 'editor' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
        >
          <Icons.Edit3 size={20} />
        </button>
        <button 
          onClick={() => setMobileViewMode('preview')}
          className={`p-3 rounded-full transition-colors ${mobileViewMode === 'preview' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
        >
          <Icons.Eye size={20} />
        </button>
      </div>

    </div>
  );
};

export default App;
