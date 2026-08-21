import React from 'react';

export default function AIVideoAnalysisPage() {
  return (
    <div className="min-h-screen bg-surface-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <header className="text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-brand-100 text-brand-700 font-bold text-sm tracking-wider uppercase mb-4 shadow-sm border border-brand-200">
            Powered by AI
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-surface-900 tracking-tight">
            AI Video <span className="text-brand-500">Analysis</span>
          </h1>
          <p className="text-surface-600 mt-4 max-w-2xl mx-auto text-lg">
            Upload your batting or bowling action and let our advanced AI model analyze your technique, biomechanics, and areas of improvement in real-time.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          
          {/* Upload Section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-surface-200/50 border border-surface-200 text-center">
              <div className="w-20 h-20 mx-auto bg-surface-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-10 h-10 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-surface-900 mb-2">Upload Video</h3>
              <p className="text-surface-500 text-sm mb-6">MP4, MOV up to 50MB. Max length 60s.</p>
              <button className="w-full bg-surface-900 hover:bg-surface-800 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md">
                Browse Files
              </button>
            </div>

            <div className="bg-gradient-to-br from-brand-500 to-accent-500 rounded-3xl p-8 text-white shadow-lg">
              <h3 className="text-lg font-bold mb-4">How it works</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <span className="font-bold text-brand-100">1.</span>
                  <span>Upload a clear side-on or front-on video of your action.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-brand-100">2.</span>
                  <span>AI tracks joint movements and angles (Pose Estimation).</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-brand-100">3.</span>
                  <span>Get actionable feedback compared to professional templates.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Analysis Dashboard Placeholder */}
          <div className="lg:col-span-2">
            <div className="bg-surface-900 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden h-full flex flex-col">
              
              {/* Fake Video Player area with Tracking Overlay */}
              <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-inner mb-8 border border-surface-700">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Player batting" 
                  className="w-full h-full object-cover opacity-60"
                />
                
                {/* Overlay Skeleton for Pose Tracking effect */}
                <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                  {/* Just some decorative lines mapping a pose roughly */}
                  <svg className="w-full h-full absolute inset-0 text-brand-400 opacity-80" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="45" y1="30" x2="50" y2="20" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1,1" />
                    <line x1="50" y1="20" x2="55" y2="35" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1,1" />
                    <line x1="55" y1="35" x2="48" y2="50" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="48" y1="50" x2="40" y2="70" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="48" y1="50" x2="60" y2="75" stroke="currentColor" strokeWidth="0.5" />
                    {/* Joints */}
                    <circle cx="50" cy="20" r="1.5" fill="#f97316" />
                    <circle cx="45" cy="30" r="1" fill="#4ade80" />
                    <circle cx="55" cy="35" r="1" fill="#4ade80" />
                    <circle cx="48" cy="50" r="1.5" fill="#f97316" />
                    <circle cx="40" cy="70" r="1" fill="#4ade80" />
                    <circle cx="60" cy="75" r="1" fill="#4ade80" />
                  </svg>
                </div>
                
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-brand-400 font-mono text-xs flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></div>
                  ANALYSIS COMPLETE
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-auto">
                <div className="bg-surface-800 rounded-xl p-4 border border-surface-700">
                  <p className="text-surface-400 text-xs font-bold uppercase tracking-wider mb-1">Bat Speed</p>
                  <p className="text-2xl font-bold text-white">85 <span className="text-sm text-surface-500 font-normal">km/h</span></p>
                </div>
                <div className="bg-surface-800 rounded-xl p-4 border border-surface-700">
                  <p className="text-surface-400 text-xs font-bold uppercase tracking-wider mb-1">Impact Angle</p>
                  <p className="text-2xl font-bold text-brand-400">42° <span className="text-sm text-surface-500 font-normal">Optimal</span></p>
                </div>
                <div className="bg-surface-800 rounded-xl p-4 border border-surface-700">
                  <p className="text-surface-400 text-xs font-bold uppercase tracking-wider mb-1">Footwork</p>
                  <p className="text-2xl font-bold text-accent-500">Late <span className="text-sm text-surface-500 font-normal">-0.2s</span></p>
                </div>
                <div className="bg-surface-800 rounded-xl p-4 border border-surface-700">
                  <p className="text-surface-400 text-xs font-bold uppercase tracking-wider mb-1">Overall Score</p>
                  <p className="text-2xl font-bold text-white">7.8<span className="text-surface-500">/10</span></p>
                </div>
              </div>
              
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}
