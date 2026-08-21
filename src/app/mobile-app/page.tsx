import React from 'react';

export default function MobileAppPage() {
  return (
    <div className="min-h-screen bg-surface-900 text-white overflow-hidden relative">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mr-64 -mt-64 w-[500px] h-[500px] rounded-full bg-brand-500/20 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-64 -mb-64 w-[500px] h-[500px] rounded-full bg-accent-500/20 blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white font-bold text-sm tracking-wider uppercase border border-white/20 backdrop-blur-md">
              Available Now
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
              Your Cricket Academy <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-500">
                In Your Pocket
              </span>
            </h1>
            <p className="text-xl text-surface-300 max-w-2xl mx-auto lg:mx-0">
              Download our official mobile app to track attendance, pay fees, view performance analytics, and chat with coaches on the go.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
              <button className="flex items-center justify-center gap-3 bg-white text-surface-900 px-6 py-3.5 rounded-xl font-bold hover:bg-surface-100 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                <svg className="w-8 h-8" viewBox="0 0 384 512" fill="currentColor">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[10px] uppercase font-semibold text-surface-500 leading-none mb-1">Download on the</div>
                  <div className="text-lg leading-none">App Store</div>
                </div>
              </button>
              
              <button className="flex items-center justify-center gap-3 bg-surface-800 text-white px-6 py-3.5 rounded-xl font-bold border border-surface-700 hover:bg-surface-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                <svg className="w-8 h-8 text-brand-400" viewBox="0 0 512 512" fill="currentColor">
                  <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[10px] uppercase font-semibold text-surface-400 leading-none mb-1">GET IT ON</div>
                  <div className="text-lg leading-none">Google Play</div>
                </div>
              </button>
            </div>
            
            <div className="pt-8 border-t border-surface-800 flex items-center justify-center lg:justify-start gap-8">
              <div className="text-center">
                <div className="text-3xl font-black text-white">4.9</div>
                <div className="text-brand-400 text-sm">★★★★★</div>
                <div className="text-surface-400 text-xs mt-1">App Store</div>
              </div>
              <div className="w-px h-12 bg-surface-800"></div>
              <div className="text-center">
                <div className="text-3xl font-black text-white">50K+</div>
                <div className="text-surface-400 text-xs mt-1">Active Players</div>
              </div>
            </div>
          </div>
          
          {/* Phone Mockup Placeholder */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative bg-surface-900 border-[8px] border-surface-800 rounded-[3rem] h-[650px] shadow-2xl overflow-hidden ring-1 ring-white/10">
              {/* Fake notch */}
              <div className="absolute top-0 inset-x-0 h-6 bg-surface-800 rounded-b-3xl w-40 mx-auto z-20"></div>
              
              {/* App UI Fake */}
              <div className="w-full h-full bg-surface-50 flex flex-col relative z-10">
                <div className="bg-brand-600 h-40 rounded-b-[2.5rem] p-6 text-white pt-12">
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-10 h-10 bg-white/20 rounded-full"></div>
                    <div className="w-6 h-6 bg-white/20 rounded-full"></div>
                  </div>
                  <div className="h-6 w-32 bg-white/20 rounded-md mb-2"></div>
                  <div className="h-4 w-20 bg-white/20 rounded-md"></div>
                </div>
                
                <div className="flex-1 p-6 space-y-6 -mt-8 relative z-10">
                  <div className="bg-white rounded-2xl p-4 shadow-lg flex gap-4 h-24">
                    <div className="w-16 bg-surface-200 rounded-xl h-full"></div>
                    <div className="flex-1 space-y-2 py-2">
                      <div className="h-4 bg-surface-200 rounded-md w-3/4"></div>
                      <div className="h-3 bg-surface-100 rounded-md w-1/2"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-2xl h-32 shadow-sm border border-surface-100 p-4 flex flex-col justify-end">
                       <div className="h-3 w-16 bg-surface-200 rounded mb-2"></div>
                       <div className="h-6 w-10 bg-brand-500 rounded"></div>
                    </div>
                    <div className="bg-white rounded-2xl h-32 shadow-sm border border-surface-100 p-4 flex flex-col justify-end">
                       <div className="h-3 w-16 bg-surface-200 rounded mb-2"></div>
                       <div className="h-6 w-10 bg-accent-500 rounded"></div>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl shadow-sm border border-surface-100 h-40"></div>
                </div>
                
                {/* Fake Bottom Nav */}
                <div className="h-20 bg-white border-t border-surface-200 flex justify-around items-center px-6 pb-4">
                  <div className="w-8 h-8 rounded-full bg-brand-500"></div>
                  <div className="w-6 h-6 rounded-full bg-surface-300"></div>
                  <div className="w-6 h-6 rounded-full bg-surface-300"></div>
                  <div className="w-6 h-6 rounded-full bg-surface-300"></div>
                </div>
              </div>
            </div>
            
            {/* Floating decorative elements */}
            <div className="absolute -left-10 top-40 bg-white p-4 rounded-2xl shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="text-brand-600 font-bold text-xl">🏆 1st</div>
              <div className="text-surface-500 text-xs font-bold mt-1">Tournament Won</div>
            </div>
            <div className="absolute -right-8 bottom-40 bg-surface-800 p-4 rounded-2xl shadow-xl animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
              <div className="text-white font-bold">New message</div>
              <div className="text-surface-400 text-xs mt-1">Coach Vikram</div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
