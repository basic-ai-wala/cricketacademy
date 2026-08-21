import React from 'react';

const users = [
  { id: "U001", name: "Ravi Shastri", email: "ravi@academy.com", role: "Head Coach", status: "Active", lastLogin: "Today, 09:00 AM" },
  { id: "U002", name: "Sunil Gavaskar", email: "sunil@academy.com", role: "Admin", status: "Active", lastLogin: "Yesterday, 04:30 PM" },
  { id: "U003", name: "Zaheer Khan", email: "zaheer@academy.com", role: "Bowling Coach", status: "Active", lastLogin: "Today, 07:15 AM" },
  { id: "U004", name: "Vikram Rathour", email: "vikram@academy.com", role: "Batting Coach", status: "Inactive", lastLogin: "20 Aug 2026" },
];

export default function AccessControlPage() {
  return (
    <div className="min-h-screen bg-surface-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-surface-900">User Access Control</h1>
            <p className="text-surface-600 mt-1">Manage roles, permissions, and system access for staff.</p>
          </div>
          <button className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-sm transition-all flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New User
          </button>
        </div>

        {/* Filters & Search */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-surface-200 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="Search users by name or email..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-surface-300 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm"
            />
            <svg className="w-5 h-5 text-surface-400 absolute left-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <select className="px-4 py-2 rounded-lg border border-surface-300 text-sm text-surface-700 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
            <option>All Roles</option>
            <option>Admin</option>
            <option>Head Coach</option>
            <option>Coach</option>
          </select>
          <select className="px-4 py-2 rounded-lg border border-surface-300 text-sm text-surface-700 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-surface-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-50 border-b border-surface-200 text-surface-600 text-sm uppercase tracking-wider">
                  <th className="p-5 font-semibold">User Details</th>
                  <th className="p-5 font-semibold">Role</th>
                  <th className="p-5 font-semibold">Status</th>
                  <th className="p-5 font-semibold">Last Login</th>
                  <th className="p-5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-surface-50/50 transition-colors">
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-surface-900">{user.name}</p>
                          <p className="text-sm text-surface-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-5">
                      <span className="bg-surface-100 text-surface-700 px-3 py-1 rounded-md text-sm font-medium border border-surface-200">
                        {user.role}
                      </span>
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${user.status === 'Active' ? 'bg-brand-500' : 'bg-surface-400'}`}></div>
                        <span className={`text-sm font-medium ${user.status === 'Active' ? 'text-surface-900' : 'text-surface-500'}`}>
                          {user.status}
                        </span>
                      </div>
                    </td>
                    <td className="p-5 text-surface-600 text-sm">
                      {user.lastLogin}
                    </td>
                    <td className="p-5 text-right space-x-3">
                      <button className="text-brand-600 hover:text-brand-800 transition-colors font-medium text-sm">
                        Edit
                      </button>
                      <button className="text-accent-600 hover:text-accent-800 transition-colors font-medium text-sm">
                        Revoke Access
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
