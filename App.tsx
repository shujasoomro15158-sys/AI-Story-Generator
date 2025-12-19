
import React, { useState, useCallback } from 'react';
import { generateStory } from './services/geminiService';
import { Story, StoryState } from './types';
import StoryCard from './components/StoryCard';

const PRESET_THEMES = ['Space Opera', 'Dark Fantasy', 'Cyberpunk', 'Cozy Mystery', 'Lost Jungle', 'Magic Realism'];

const App: React.FC = () => {
  const [theme, setTheme] = useState('');
  const [state, setState] = useState<StoryState>({
    story: null,
    isLoading: false,
    error: null,
  });

  const handleGenerate = async () => {
    if (!theme.trim()) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const result = await generateStory(theme);
      setState({
        story: {
          ...result,
          theme: theme.trim(),
          timestamp: Date.now(),
        },
        isLoading: false,
        error: null,
      });
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || 'An unexpected error occurred.',
      }));
    }
  };

  const handleCopy = useCallback(() => {
    if (state.story) {
      const textToCopy = `${state.story.title}\n\n${state.story.content}`;
      navigator.clipboard.writeText(textToCopy);
      alert('Story copied to clipboard!');
    }
  }, [state.story]);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold serif text-xl italic">M</div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Mythos</h1>
          </div>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-slate-800 transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          </a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 mt-12">
        {/* Intro Section */}
        <section className="text-center mb-16">
          <h2 className="serif text-4xl md:text-6xl font-bold text-slate-900 mb-6">Unleash your imagination</h2>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Enter a theme or choose a preset below to generate a unique AI-crafted short story.
          </p>
        </section>

        {/* Input Area */}
        <div className="bg-white p-2 rounded-2xl shadow-lg border border-slate-100 mb-12">
          <div className="flex flex-col md:flex-row gap-2">
            <input 
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="E.g., A clockwork city in the clouds..."
              className="flex-1 px-6 py-4 bg-transparent text-slate-800 text-lg focus:outline-none placeholder:text-slate-300"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
            <button 
              onClick={handleGenerate}
              disabled={state.isLoading || !theme.trim()}
              className={`px-8 py-4 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2 ${
                state.isLoading || !theme.trim() 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 shadow-lg shadow-indigo-200'
              }`}
            >
              {state.isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Weaving...</span>
                </>
              ) : (
                <span>Generate</span>
              )}
            </button>
          </div>
        </div>

        {/* Preset Themes */}
        <div className="flex flex-wrap gap-2 justify-center mb-16">
          {PRESET_THEMES.map(t => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                theme === t 
                ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' 
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Error Handling */}
        {state.error && (
          <div className="mb-12 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center space-x-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm font-medium">{state.error}</p>
          </div>
        )}

        {/* Loading Skeleton */}
        {state.isLoading && (
          <div className="animate-pulse space-y-8 bg-white p-8 rounded-2xl border border-slate-100">
            <div className="h-4 bg-slate-100 rounded-full w-24"></div>
            <div className="space-y-3">
              <div className="h-10 bg-slate-100 rounded-lg w-3/4"></div>
              <div className="h-10 bg-slate-100 rounded-lg w-1/2"></div>
            </div>
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-4 bg-slate-50 rounded-full w-full"></div>
              ))}
              <div className="h-4 bg-slate-50 rounded-full w-4/5"></div>
            </div>
          </div>
        )}

        {/* Story Display */}
        {state.story && !state.isLoading && (
          <StoryCard story={state.story} onCopy={handleCopy} />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-100 py-10 text-center">
        <p className="text-slate-400 text-sm">
          Built with React, Gemini API, and Tailwind CSS.
        </p>
      </footer>
    </div>
  );
};

export default App;
