import React from 'react';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-surface-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-surface-900">Admin Panel</h1>
          <p className="text-surface-600 mt-1">Academy overview and management.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a href="/admin/access-control" className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-surface-900 mb-2">Access Control</h2>
            <p className="text-surface-500">Manage Users & Roles</p>
          </a>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200 opacity-60">
            <h2 className="text-xl font-bold text-surface-900 mb-2">Financials</h2>
            <p className="text-surface-500">Fee Collection Overview</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200 opacity-60">
            <h2 className="text-xl font-bold text-surface-900 mb-2">Academy Settings</h2>
            <p className="text-surface-500">Global Configuration</p>
          </div>
        </div>
      </div>
    </div>
  );
}
