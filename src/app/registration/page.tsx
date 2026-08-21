import React from 'react';

export default function RegistrationPage() {
  return (
    <div className="min-h-screen bg-surface-50 py-12 px-6">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-surface-200">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-surface-900 tracking-tight">
            Join the <span className="text-brand-500">Academy</span>
          </h1>
          <p className="text-surface-600 mt-2">Fill out the form below to register.</p>
        </header>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">First Name</label>
              <input type="text" className="w-full px-4 py-2 border border-surface-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="First Name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">Last Name</label>
              <input type="text" className="w-full px-4 py-2 border border-surface-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="Last Name" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Date of Birth</label>
            <input type="date" className="w-full px-4 py-2 border border-surface-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Select Program</label>
            <select className="w-full px-4 py-2 border border-surface-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none">
              <option>Junior Foundation (6-12 Years)</option>
              <option>Elite Batch (13-19 Years)</option>
              <option>Pro Analytics (Open)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Upload ID Proof / Birth Certificate</label>
            <input type="file" className="w-full px-4 py-2 border border-surface-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none bg-surface-50" />
          </div>

          <button type="button" className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md">
            Submit Application & Pay Fee
          </button>
        </form>
      </div>
    </div>
  );
}
