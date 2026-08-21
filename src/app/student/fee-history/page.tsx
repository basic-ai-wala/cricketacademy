import React from 'react';

// DUMMY DATA
const feeRecords = [
  { id: "INV-001", date: "01 Jan 2026", amount: "₹5000", status: "Paid", method: "Credit Card" },
  { id: "INV-002", date: "01 Feb 2026", amount: "₹5000", status: "Paid", method: "UPI" },
  { id: "INV-003", date: "01 Mar 2026", amount: "₹5000", status: "Pending", method: "-" },
];

export default function FeeHistoryPage() {
  return (
    <div className="min-h-screen bg-surface-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <header>
          <h1 className="text-3xl font-bold text-surface-900">Fee History</h1>
          <p className="text-surface-600 mt-1">View your past transactions and pending dues.</p>
        </header>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-surface-200 border-l-4 border-l-brand-500">
            <h3 className="text-sm font-medium text-surface-500 uppercase tracking-wider">Total Paid</h3>
            <p className="text-3xl font-bold text-surface-900 mt-2">₹10,000</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-surface-200 border-l-4 border-l-accent-500">
            <h3 className="text-sm font-medium text-surface-500 uppercase tracking-wider">Pending Dues</h3>
            <p className="text-3xl font-bold text-surface-900 mt-2">₹5,000</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-surface-200">
            <h3 className="text-sm font-medium text-surface-500 uppercase tracking-wider">Next Due Date</h3>
            <p className="text-3xl font-bold text-surface-900 mt-2">15 Mar 2026</p>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-surface-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-50 border-b border-surface-200 text-surface-600 text-sm">
                  <th className="p-4 font-semibold">Invoice ID</th>
                  <th className="p-4 font-semibold">Date</th>
                  <th className="p-4 font-semibold">Amount</th>
                  <th className="p-4 font-semibold">Method</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200">
                {feeRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-surface-50/50 transition-colors">
                    <td className="p-4 text-surface-900 font-medium">{record.id}</td>
                    <td className="p-4 text-surface-600">{record.date}</td>
                    <td className="p-4 text-surface-900 font-medium">{record.amount}</td>
                    <td className="p-4 text-surface-600">{record.method}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        record.status === 'Paid' 
                          ? 'bg-brand-100 text-brand-700' 
                          : 'bg-accent-100 text-accent-700'
                      }`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {record.status === 'Paid' ? (
                        <button className="text-brand-600 hover:text-brand-800 font-medium text-sm transition-colors">
                          Download Receipt
                        </button>
                      ) : (
                        <button className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors shadow-sm">
                          Pay Now
                        </button>
                      )}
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
