import React from 'react';

export default function PerformanceAnalyticsPage() {
  return (
    <div className="min-h-screen bg-surface-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-surface-900 tracking-tight">
              Performance <span className="text-accent-500">Analytics</span>
            </h1>
            <p className="text-surface-600 mt-2 text-lg">
              Detailed metrics and historical tracking of player progress.
            </p>
          </div>
          <div className="flex gap-3">
            <select className="bg-white border border-surface-300 text-surface-700 px-4 py-2 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-sm">
              <option>Batting Stats</option>
              <option>Bowling Stats</option>
              <option>Fitness Metrics</option>
            </select>
            <button className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
              Export PDF
            </button>
          </div>
        </header>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Matches Played", value: "32", trend: "+4 this month" },
            { label: "Batting Avg", value: "45.6", trend: "+2.1 vs last season" },
            { label: "Strike Rate", value: "128.4", trend: "Top 10% in Academy" },
            { label: "Fitness Score", value: "92/100", trend: "Excellent" }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-surface-200">
              <p className="text-surface-500 text-sm font-bold uppercase tracking-wider mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-surface-900">{stat.value}</p>
              <p className="text-brand-600 text-xs font-medium mt-2">{stat.trend}</p>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          
          {/* Chart 1 Placeholder (CSS Based) */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-surface-200">
            <h3 className="text-xl font-bold text-surface-900 mb-6">Runs Scored (Last 6 Months)</h3>
            <div className="h-64 flex items-end gap-4">
              {[45, 60, 30, 85, 110, 75].map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="w-full bg-brand-100 rounded-t-md relative group-hover:bg-brand-200 transition-colors" style={{ height: `${(val / 120) * 100}%` }}>
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-surface-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {val}
                    </div>
                  </div>
                  <span className="text-xs text-surface-500 font-medium">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][idx]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chart 2 Placeholder (Radar style or Horizontal Bars) */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-surface-200">
            <h3 className="text-xl font-bold text-surface-900 mb-6">Skill Breakdown</h3>
            <div className="space-y-6">
              {[
                { skill: "Cover Drive", score: 85 },
                { skill: "Pull Shot", score: 65 },
                { skill: "Running between wickets", score: 90 },
                { skill: "Defensive Technique", score: 75 },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm font-bold text-surface-700 mb-2">
                    <span>{item.skill}</span>
                    <span>{item.score}%</span>
                  </div>
                  <div className="w-full h-3 bg-surface-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${item.score > 80 ? 'bg-brand-500' : item.score > 70 ? 'bg-yellow-400' : 'bg-accent-500'}`} 
                      style={{ width: `${item.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
