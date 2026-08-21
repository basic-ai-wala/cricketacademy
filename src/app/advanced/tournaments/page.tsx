import React from 'react';

const tournaments = [
  { id: 1, name: "State U-16 Championship", status: "Ongoing", dates: "10 Aug - 30 Aug 2026", teams: 16 },
  { id: 2, name: "Academy Premier League", status: "Upcoming", dates: "15 Sep - 05 Oct 2026", teams: 8 },
  { id: 3, name: "Summer Smash T20", status: "Completed", dates: "01 May - 15 May 2026", teams: 12 },
];

export default function TournamentsPage() {
  return (
    <div className="min-h-screen bg-surface-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-surface-900 tracking-tight">
              Tournament <span className="text-brand-500">Module</span>
            </h1>
            <p className="text-surface-600 mt-2 text-lg">
              Track live matches, standings, and register your team for upcoming tournaments.
            </p>
          </div>
          <button className="bg-surface-900 hover:bg-surface-800 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md">
            Register Team
          </button>
        </header>

        {/* Live Match Banner */}
        <div className="bg-gradient-to-r from-surface-900 to-brand-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6">
            <span className="flex items-center gap-2 bg-accent-500/20 text-accent-400 border border-accent-500/50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
              Live Now
            </span>
          </div>
          <h2 className="text-2xl font-bold mb-6">State U-16 Championship - Final</h2>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl font-black">Academy Warriors</h3>
              <p className="text-brand-400 font-mono text-4xl mt-2">156/4 <span className="text-lg text-surface-400">(18.2 ov)</span></p>
              <p className="text-surface-300 mt-1 text-sm">R. Sharma 65* (42) | V. Singh 32 (21)</p>
            </div>
            
            <div className="text-2xl font-black text-surface-500 italic">VS</div>
            
            <div className="flex-1 text-center md:text-right">
              <h3 className="text-3xl font-black">City Strikers</h3>
              <p className="text-surface-400 font-mono text-4xl mt-2">Yet to bat</p>
            </div>
          </div>
        </div>

        {/* Tournament List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tournaments.map((t) => (
            <div key={t.id} className="bg-white rounded-2xl p-6 shadow-sm border border-surface-200 hover:shadow-md transition-shadow group cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  t.status === 'Ongoing' ? 'bg-accent-100 text-accent-700' :
                  t.status === 'Upcoming' ? 'bg-brand-100 text-brand-700' :
                  'bg-surface-100 text-surface-600'
                }`}>
                  {t.status}
                </span>
                <span className="text-surface-400 group-hover:text-brand-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </div>
              <h3 className="text-xl font-bold text-surface-900 mb-2">{t.name}</h3>
              <div className="space-y-2 mt-4 text-sm text-surface-600">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  {t.dates}
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  {t.teams} Teams
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
