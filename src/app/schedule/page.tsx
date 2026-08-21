import React from 'react';
import HolidayCalendar from '@/components/Phase2/HolidayCalendar';

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-surface-50 py-12 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-surface-900 tracking-tight">Academy <span className="text-brand-500">Schedule</span></h1>
          <p className="text-surface-600 mt-4 text-lg">Weekly timetables, upcoming events, and holidays.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-surface-200">
            <h2 className="text-2xl font-bold text-surface-900 mb-6">Weekly Timetable</h2>
            
            <div className="space-y-4">
              {[
                { batch: "U-14 Boys", days: "Mon, Wed, Fri", time: "4:00 PM - 6:00 PM", coach: "Vikram Singh" },
                { batch: "U-16 Boys", days: "Tue, Thu, Sat", time: "4:00 PM - 6:30 PM", coach: "Rahul Dravid" },
                { batch: "Senior Team", days: "Mon to Sat", time: "6:30 AM - 9:00 AM", coach: "Vikram Singh" },
                { batch: "Girls Open", days: "Mon, Wed, Fri", time: "5:00 PM - 7:00 PM", coach: "Anjali Sharma" },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 bg-surface-50 rounded-xl border border-surface-100 hover:shadow-md transition-shadow">
                  <div>
                    <h3 className="font-bold text-lg text-surface-900">{item.batch}</h3>
                    <p className="text-sm text-surface-600">Coach: {item.coach}</p>
                  </div>
                  <div className="mt-2 md:mt-0 text-left md:text-right">
                    <span className="block font-bold text-brand-600">{item.days}</span>
                    <span className="text-sm text-surface-500">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-1 space-y-8">
            <HolidayCalendar />
          </div>
        </div>
      </div>
    </div>
  );
}
