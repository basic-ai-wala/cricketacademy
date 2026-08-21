import React from 'react';
import SocialLinks from '@/components/Phase2/SocialLinks';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-surface-50 py-12 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-surface-900 tracking-tight">
            Contact <span className="text-brand-500">Us</span>
          </h1>
          <p className="text-surface-600 mt-6 text-lg leading-relaxed">
            Have questions about our programs or admissions? Get in touch with our team today.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-surface-200">
            <h2 className="text-2xl font-bold text-surface-900 mb-6">Send us a message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-surface-700 mb-1">Name</label>
                <input type="text" className="w-full px-4 py-3 border border-surface-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-700 mb-1">Email</label>
                <input type="email" className="w-full px-4 py-3 border border-surface-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="Your Email" />
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 border border-surface-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="How can we help you?"></textarea>
              </div>
              <button type="button" className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info & Socials */}
          <div className="space-y-8">
            <div className="bg-surface-900 text-white p-8 rounded-3xl shadow-xl">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="text-brand-400 mt-1">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-bold">Academy Ground</h3>
                    <p className="text-surface-400">Sector 15, Sports Complex<br/>New Delhi, India 110001</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="text-brand-400 mt-1">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-bold">Phone</h3>
                    <p className="text-surface-400">+91 98765 43210</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="text-brand-400 mt-1">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-bold">Email</h3>
                    <p className="text-surface-400">info@cricketacademy.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <SocialLinks />
          </div>
        </div>
      </div>
    </div>
  );
}
