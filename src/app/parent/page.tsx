import React from 'react';

export default function ParentDashboard() {
  return (
    <div className="min-h-screen bg-surface-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-surface-900">Parent Dashboard</h1>
          <p className="text-surface-600 mt-1">Overview of your child's progress.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a href="/parent/notifications" className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-surface-900 mb-2">Notifications</h2>
            <p className="text-surface-500">2 unread alerts</p>
          </a>
          <a href="/coach/communication" className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-surface-900 mb-2">Message Coach</h2>
            <p className="text-surface-500">Chat with instructors</p>
          </a>
          <a href="/student/fee-history" className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-surface-900 mb-2">Pay Fees</h2>
            <p className="text-accent-600 font-medium">Due in 5 days</p>
          </a>
        </div>
      </div>
    </div>
  );
}
