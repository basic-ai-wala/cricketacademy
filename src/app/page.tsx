import React from 'react';
import FooterQuickLinks from '@/components/Phase2/FooterQuickLinks';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface-50">
      
      {/* Hero Section */}
      <section className="relative h-[90vh] bg-surface-900 overflow-hidden flex items-center justify-center">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0 opacity-40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Cricket Stadium" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-transparent to-surface-900/50"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-500/20 text-brand-400 font-bold text-sm tracking-widest uppercase border border-brand-500/30 backdrop-blur-md mb-6">
            Train with the Best
          </span>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight mb-6">
            Master Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-500">Game</span>
          </h1>
          <p className="text-xl md:text-2xl text-surface-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            State-of-the-art facilities, expert coaching, and AI-driven performance tracking to take your cricket skills to the professional level.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="/registration" className="bg-brand-600 hover:bg-brand-500 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-brand-500/30">
              Join Academy
            </a>
            <a href="/programs" className="bg-surface-800 hover:bg-surface-700 text-white font-bold py-4 px-8 rounded-full border border-surface-600 transition-all transform hover:-translate-y-1">
              Explore Programs
            </a>
          </div>
        </div>
      </section>

      {/* Features / Why Choose Us */}
      <section className="py-24 px-6 relative z-20 -mt-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: "🏏", title: "Expert Coaching", desc: "Learn from former international players and BCCI certified coaches." },
            { icon: "🤖", title: "AI Analysis", desc: "Biomechanical video analysis to perfect your batting and bowling action." },
            { icon: "🏆", title: "Pro Tournaments", desc: "Regular competitive matches and exposure to state-level selectors." }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-xl shadow-surface-200/50 border border-surface-100 hover:-translate-y-2 transition-transform duration-300">
              <div className="text-5xl mb-6">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-surface-900 mb-3">{feature.title}</h3>
              <p className="text-surface-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Coach Intro Section */}
      <section className="py-24 px-6 bg-surface-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-brand-500 rounded-3xl rotate-3 transform scale-105 opacity-20"></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://images.unsplash.com/photo-1593341646782-e0b495cff86d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Head Coach" 
              className="relative z-10 rounded-3xl shadow-2xl w-full object-cover aspect-[4/5]"
            />
            <div className="absolute bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-xs hidden md:block">
              <div className="font-bold text-surface-900 text-lg">Vikram Singh</div>
              <div className="text-brand-600 text-sm font-bold uppercase tracking-wider mb-2">Head Coach</div>
              <p className="text-surface-600 text-sm italic">"My mission is to build character before creating champions."</p>
            </div>
          </div>
          
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-extrabold text-surface-900 tracking-tight">
              Meet The <span className="text-brand-500">Mastermind</span>
            </h2>
            <p className="text-lg text-surface-600 leading-relaxed">
              With over 15 years of international cricket experience and 10 years of professional coaching, Vikram Singh brings a wealth of knowledge to the academy. He has successfully mentored over 50 players who now represent state and national teams.
            </p>
            <ul className="space-y-4">
              {['BCCI Level 3 Certified Coach', 'Former State Team Captain', 'Specialist in Batting Technique & Mental Conditioning'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-surface-700 font-medium">
                  <svg className="w-6 h-6 text-accent-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <a href="/about" className="inline-block mt-4 text-brand-600 font-bold hover:text-brand-800 transition-colors border-b-2 border-brand-500 pb-1">
              Read Full Profile &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-surface-900 text-white overflow-hidden relative">
         <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/20 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/20 rounded-full blur-[100px]"></div>
         
         <div className="max-w-7xl mx-auto relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-16">
              Words from our <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-500">Champions</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
               <div className="bg-surface-800 p-10 rounded-3xl border border-surface-700 relative">
                  <div className="text-6xl text-surface-600 absolute top-6 right-6 opacity-30">"</div>
                  <p className="text-xl text-surface-300 leading-relaxed mb-8 relative z-10">
                    "The AI video analysis completely transformed my batting stance. Within 3 months, my strike rate improved significantly, and I was selected for the state U-19 team."
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-brand-500 rounded-full flex items-center justify-center font-bold text-xl">R</div>
                    <div>
                      <div className="font-bold text-white text-lg">Rahul Verma</div>
                      <div className="text-brand-400 text-sm">State U-19 Player</div>
                    </div>
                  </div>
               </div>
               
               <div className="bg-surface-800 p-10 rounded-3xl border border-surface-700 relative">
                  <div className="text-6xl text-surface-600 absolute top-6 right-6 opacity-30">"</div>
                  <p className="text-xl text-surface-300 leading-relaxed mb-8 relative z-10">
                    "As a parent, the portal is a game changer. I get instant updates on my son's attendance, performance metrics, and can easily pay fees online. Highly professional setup!"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-accent-500 rounded-full flex items-center justify-center font-bold text-xl">S</div>
                    <div>
                      <div className="font-bold text-white text-lg">Sunita Patel</div>
                      <div className="text-accent-400 text-sm">Parent</div>
                    </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-surface-200 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-black text-surface-900 tracking-tight mb-4">CRICKET<span className="text-brand-600">ACADEMY</span></h2>
            <p className="text-surface-600 max-w-sm mb-6">
              Empowering the next generation of cricketing legends with world-class facilities and mentorship.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-10 h-10 rounded-full bg-surface-100 flex items-center justify-center text-surface-600 hover:bg-brand-100 hover:text-brand-600 transition-colors cursor-pointer">In</div>
              <div className="w-10 h-10 rounded-full bg-surface-100 flex items-center justify-center text-surface-600 hover:bg-brand-100 hover:text-brand-600 transition-colors cursor-pointer">Fb</div>
              <div className="w-10 h-10 rounded-full bg-surface-100 flex items-center justify-center text-surface-600 hover:bg-brand-100 hover:text-brand-600 transition-colors cursor-pointer">Yt</div>
            </div>
          </div>
          
          <div>
             <FooterQuickLinks />
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-surface-900 mb-4">Portals</h3>
            <ul className="space-y-2">
              <li><a href="/login" className="text-surface-600 hover:text-brand-600 transition-colors">Student Login</a></li>
              <li><a href="/login" className="text-surface-600 hover:text-brand-600 transition-colors">Parent Login</a></li>
              <li><a href="/login" className="text-surface-600 hover:text-brand-600 transition-colors">Coach Portal</a></li>
              <li><a href="/login" className="text-surface-600 hover:text-brand-600 transition-colors">Admin Dashboard</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-surface-200 text-center text-surface-500 text-sm">
          &copy; 2026 Cricket Academy. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
