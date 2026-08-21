import React from 'react';

export default function StudentAttendance() {
  return (
    <div className="min-h-screen bg-surface-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-surface-900">Attendance Record</h1>
          <p className="text-surface-600 mt-1">Track your presence in training sessions.</p>
        </header>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center border-4 border-brand-500">
              <span className="text-2xl font-bold text-brand-700">85%</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-surface-900">Current Month</h2>
              <p className="text-surface-500 text-sm">Target: 90%</p>
            </div>
          </div>
          
          <div className="space-y-3">
             <div className="flex justify-between p-4 border-b border-surface-100">
               <span className="font-medium text-surface-900">20 Aug 2026 (Mon)</span>
               <span className="text-green-600 font-bold">Present</span>
             </div>
             <div className="flex justify-between p-4 border-b border-surface-100">
               <span className="font-medium text-surface-900">18 Aug 2026 (Sat)</span>
               <span className="text-red-500 font-bold">Absent</span>
             </div>
             <div className="flex justify-between p-4 border-b border-surface-100">
               <span className="font-medium text-surface-900">16 Aug 2026 (Thu)</span>
               <span className="text-green-600 font-bold">Present</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
