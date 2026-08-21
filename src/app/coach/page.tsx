import React from 'react';

export default function CoachDashboard() {
  return (
    <div className="min-h-screen bg-surface-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-surface-900">Coach Dashboard</h1>
          <p className="text-surface-600 mt-1">Manage your batches and students.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a href="/coach/communication" className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-surface-900 mb-2">Parent Communication</h2>
            <p className="text-surface-500">Send updates and messages.</p>
          </a>
          <a href="/schedule" className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-surface-900 mb-2">My Schedule</h2>
            <p className="text-surface-500">View your upcoming batches.</p>
          </a>
        </div>
      </div>
    </div>
  );
}
