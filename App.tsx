
import React from 'react';
import Shopper from './components/Shopper';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 selection:bg-indigo-600/50">
      <header className="p-8 flex justify-center items-center bg-[#020617]/40 backdrop-blur-3xl sticky top-0 z-[60] border-b border-white/[0.02]">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-600/40">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h1 className="text-lg font-black tracking-[0.3em] uppercase text-white/90">GroceryLink <span className="text-indigo-500">OS</span></h1>
        </div>
      </header>
      
      <main className="p-6 md:p-12">
        <div className="max-w-5xl mx-auto">
          <Shopper />
        </div>
      </main>
      
      <footer className="p-16 text-center">
        <div className="flex justify-center items-center gap-6 mb-4">
           <div className="h-px w-6 bg-white/5"></div>
           <p className="text-slate-800 text-[9px] font-black uppercase tracking-[0.5em]">Global Logistics Network</p>
           <div className="h-px w-6 bg-white/5"></div>
        </div>
        <p className="text-slate-700 text-[10px] font-bold">Blinkit • Zepto • Instamart Optimized</p>
      </footer>
    </div>
  );
};

export default App;
