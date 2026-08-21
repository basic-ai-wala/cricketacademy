import React from 'react';

const AboutGallerySnippet = () => {
  return (
    <div className="bg-surface-50 p-8 rounded-3xl shadow-sm border border-surface-200 mt-12">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-surface-900">Life at Academy</h2>
          <p className="text-surface-600 text-sm">Glimpses of our daily training and facilities.</p>
        </div>
        <a href="/gallery" className="text-brand-600 font-bold hover:text-brand-800 transition-colors hidden sm:block">
          View Full Gallery &rarr;
        </a>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="aspect-square rounded-2xl overflow-hidden shadow-sm group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={`https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80`}
              alt="Academy life" 
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
      
      <div className="mt-6 text-center sm:hidden">
        <a href="/gallery" className="text-brand-600 font-bold hover:text-brand-800 transition-colors">
          View Full Gallery &rarr;
        </a>
      </div>
    </div>
  );
};

export default AboutGallerySnippet;
