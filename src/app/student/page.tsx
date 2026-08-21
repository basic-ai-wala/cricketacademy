import React from 'react';

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-surface-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-surface-900">Student Dashboard</h1>
          <p className="text-surface-600 mt-1">Welcome back, Aryan!</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Attendance", value: "85%", link: "/student/attendance", color: "brand" },
            { title: "Fees Due", value: "₹2,500", link: "/student/fee-history", color: "accent" },
            { title: "Certificates", value: "3", link: "/student/certificates", color: "green" },
            { title: "Performance", value: "View", link: "/advanced/performance", color: "purple" },
          ].map((card, idx) => (
            <a key={idx} href={card.link} className="bg-white p-6 rounded-2xl shadow-sm border border-surface-200 hover:shadow-md transition-shadow group">
              <h3 className="text-surface-500 text-sm font-bold uppercase tracking-wider mb-2">{card.title}</h3>
              <p className="text-3xl font-bold text-surface-900 group-hover:text-brand-600 transition-colors">{card.value}</p>
            </a>
          ))}
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200">
          <h2 className="text-xl font-bold text-surface-900 mb-6">Upcoming Sessions</h2>
          <div className="space-y-4">
             <div className="p-4 bg-surface-50 rounded-xl flex justify-between items-center">
               <div>
                 <p className="font-bold">Net Practice (Batting)</p>
                 <p className="text-sm text-surface-500">Today, 4:00 PM</p>
               </div>
               <span className="bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold">Upcoming</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
