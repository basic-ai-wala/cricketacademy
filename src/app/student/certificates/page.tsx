import React from 'react';

const certificates = [
  { id: "CERT-001", title: "Basic Batting Techniques", date: "15 Dec 2025", type: "Completion" },
  { id: "CERT-002", title: "U-16 Summer Camp 2025", date: "30 Jul 2025", type: "Participation" },
  { id: "CERT-003", title: "Player of the Month", date: "01 Nov 2025", type: "Achievement" },
];

export default function CertificatesPage() {
  return (
    <div className="min-h-screen bg-surface-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <header>
          <h1 className="text-3xl font-bold text-surface-900">My Certificates</h1>
          <p className="text-surface-600 mt-1">Download and share your verified academy certificates.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div key={cert.id} className="bg-white rounded-2xl p-6 shadow-sm border border-surface-200 hover:shadow-md transition-shadow group relative overflow-hidden">
              {/* Decorative Ribbon */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-brand-50 rounded-bl-full -mr-4 -mt-4 opacity-50 transition-transform group-hover:scale-110"></div>
              
              <div className="flex flex-col h-full space-y-4">
                <div>
                  <span className={`inline-block px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider mb-3
                    ${cert.type === 'Achievement' ? 'bg-accent-100 text-accent-700' : 
                      cert.type === 'Completion' ? 'bg-brand-100 text-brand-700' : 
                      'bg-surface-100 text-surface-700'}`}>
                    {cert.type}
                  </span>
                  <h3 className="text-lg font-bold text-surface-900 leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-surface-500 mt-1">Issued: {cert.date}</p>
                </div>
                
                <div className="flex-1"></div>
                
                <div className="pt-4 border-t border-surface-100 flex gap-3">
                  <button className="flex-1 bg-surface-100 hover:bg-surface-200 text-surface-700 py-2 rounded-lg text-sm font-medium transition-colors flex justify-center items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    Preview
                  </button>
                  <button className="flex-1 bg-brand-500 hover:bg-brand-600 text-white py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex justify-center items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {certificates.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-surface-200 border-dashed">
            <p className="text-surface-500">No certificates earned yet. Keep practicing!</p>
          </div>
        )}

      </div>
    </div>
  );
}
