import React from 'react';
import AboutGallerySnippet from '@/components/Phase2/AboutGallerySnippet';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-surface-50 py-12 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-surface-900 tracking-tight">
            About Our <span className="text-brand-500">Academy</span>
          </h1>
          <p className="text-surface-600 mt-6 text-lg leading-relaxed">
            Founded with a vision to nurture grassroots talent into world-class cricketers, our academy has been at the forefront of cricket coaching for over a decade. We believe in building character before creating champions.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mt-12">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200">
            <h3 className="text-4xl font-black text-brand-500 mb-2">10+</h3>
            <p className="text-surface-700 font-bold uppercase tracking-wide">Years of Excellence</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200">
            <h3 className="text-4xl font-black text-accent-500 mb-2">50+</h3>
            <p className="text-surface-700 font-bold uppercase tracking-wide">State Level Players</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200">
            <h3 className="text-4xl font-black text-green-500 mb-2">5</h3>
            <p className="text-surface-700 font-bold uppercase tracking-wide">Pro Coaches</p>
          </div>
        </div>

        <AboutGallerySnippet />
      </div>
    </div>
  );
}
