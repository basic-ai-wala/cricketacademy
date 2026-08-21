import React from 'react';

const notifications = [
  { 
    id: "N001", 
    type: "Performance", 
    title: "Monthly Assessment Report", 
    message: "Rahul's batting average has improved by 15% this month. Great progress on cover drives.",
    date: "20 Aug 2026", 
    isRead: false 
  },
  { 
    id: "N002", 
    type: "Attendance", 
    title: "Absent from Practice", 
    message: "Rahul missed the morning fitness camp on 18 Aug 2026.",
    date: "18 Aug 2026", 
    isRead: true 
  },
  { 
    id: "N003", 
    type: "Announcement", 
    title: "Upcoming Tournament Selection", 
    message: "Selections for the U-16 State Tournament will be held next weekend.",
    date: "15 Aug 2026", 
    isRead: true 
  },
];

export default function ParentNotificationsPage() {
  return (
    <div className="min-h-screen bg-surface-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-surface-900">Notifications</h1>
            <p className="text-surface-600 mt-1">Stay updated with your child&apos;s progress and academy alerts.</p>
          </div>
          <button className="text-sm font-medium text-brand-600 hover:text-brand-800 transition-colors bg-brand-50 px-3 py-1.5 rounded-md">
            Mark all as read
          </button>
        </header>

        <div className="space-y-4">
          {notifications.map((notif) => (
            <div 
              key={notif.id} 
              className={`p-6 rounded-2xl border transition-all ${
                notif.isRead 
                  ? 'bg-white border-surface-200' 
                  : 'bg-brand-50/30 border-brand-200 shadow-sm'
              }`}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  {notif.type === 'Performance' && (
                    <div className="w-10 h-10 rounded-full bg-accent-100 text-accent-600 flex items-center justify-center">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                  )}
                  {notif.type === 'Attendance' && (
                    <div className="w-10 h-10 rounded-full bg-surface-100 text-surface-600 flex items-center justify-center">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  )}
                  {notif.type === 'Announcement' && (
                    <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                      </svg>
                    </div>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className={`text-lg font-bold ${notif.isRead ? 'text-surface-800' : 'text-surface-900'}`}>
                      {notif.title}
                    </h3>
                    <span className="text-xs text-surface-500 font-medium whitespace-nowrap ml-4">
                      {notif.date}
                    </span>
                  </div>
                  <p className={`mt-2 ${notif.isRead ? 'text-surface-600' : 'text-surface-700 font-medium'}`}>
                    {notif.message}
                  </p>
                  
                  {!notif.isRead && (
                    <div className="mt-4">
                      <button className="text-sm font-bold text-brand-600 hover:text-brand-800 transition-colors">
                        View Details &rarr;
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
