import React from 'react';

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-surface-50 py-12 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-surface-900 tracking-tight">
            Our <span className="text-brand-500">Programs</span>
          </h1>
          <p className="text-surface-600 mt-6 text-lg leading-relaxed">
            Tailored coaching programs for every age and skill level. Whether you are picking up a bat for the first time or preparing for professional trials, we have a batch for you.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Junior Foundation", age: "6-12 Years", desc: "Focus on basics, fitness, and enjoying the game.", price: "₹2,500/mo" },
            { title: "Elite Batch", age: "13-19 Years", desc: "Advanced technical coaching and match simulations.", price: "₹4,000/mo", popular: true },
            { title: "Pro Analytics", age: "Open", desc: "1-on-1 AI video analysis and professional mentorship.", price: "₹8,000/mo" }
          ].map((prog, idx) => (
            <div key={idx} className={`bg-white p-8 rounded-3xl shadow-sm border ${prog.popular ? 'border-brand-500 ring-2 ring-brand-500/20 relative' : 'border-surface-200'}`}>
              {prog.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</span>}
              <h3 className="text-2xl font-bold text-surface-900">{prog.title}</h3>
              <span className="inline-block mt-2 px-3 py-1 bg-surface-100 text-surface-600 text-sm font-bold rounded-md">{prog.age}</span>
              <p className="mt-6 text-surface-600 h-16">{prog.desc}</p>
              <div className="mt-8 pt-8 border-t border-surface-100">
                <span className="text-3xl font-black text-surface-900">{prog.price}</span>
              </div>
              <a href="/registration" className={`mt-6 block text-center py-3 px-6 rounded-xl font-bold transition-all ${prog.popular ? 'bg-brand-600 text-white hover:bg-brand-700' : 'bg-surface-100 text-surface-900 hover:bg-surface-200'}`}>
                Enroll Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
