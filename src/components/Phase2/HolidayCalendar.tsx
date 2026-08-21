import React from 'react';

const holidays = [
  { date: "15 Aug 2026", name: "Independence Day", type: "National Holiday" },
  { date: "02 Oct 2026", name: "Gandhi Jayanti", type: "National Holiday" },
  { date: "24 Oct 2026", name: "Diwali", type: "Festival Holiday" },
];

const HolidayCalendar = () => {
  return (
    <div id="holiday-calendar" className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200">
      <div className="flex items-center gap-3 mb-6 border-b border-surface-200 pb-4">
        <svg className="w-8 h-8 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h2 className="text-2xl font-bold text-surface-900">Holiday Calendar</h2>
      </div>
      
      <div className="space-y-4">
        {holidays.map((holiday, idx) => (
          <div key={idx} className="flex justify-between items-center p-4 bg-surface-50 rounded-xl border border-surface-100 hover:bg-white transition-colors">
            <div>
              <h3 className="font-bold text-surface-900">{holiday.name}</h3>
              <p className="text-sm text-surface-500">{holiday.type}</p>
            </div>
            <div className="text-right">
              <span className="bg-brand-100 text-brand-800 font-bold px-4 py-1.5 rounded-lg text-sm">
                {holiday.date}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HolidayCalendar;
