import React from 'react';

// DUMMY DATA (Images from Unsplash related to cricket/sports)
const photos = [
  "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1624526267942-ab0f0b580615?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1599839619722-39751411ea63?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1587280501635-a1976a26dfab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1616421949110-8b1e0f0ec538?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
];

const videos = [
  { id: "v1", title: "Masterclass: Cover Drive", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { id: "v2", title: "U-19 Team Highlights", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { id: "v3", title: "Fitness Training Camp", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
];

const achievements = [
  { id: 1, title: "State Champions 2025", desc: "Our U-16 team won the state championship with a remarkable unbeaten streak.", icon: "🏆" },
  { id: 2, title: "100+ Pro Players", desc: "Successfully trained players who are now representing teams in national leagues.", icon: "🏅" },
  { id: 3, title: "Best Academy Award", desc: "Voted the best sports academy in the region for world-class facilities and coaching.", icon: "⭐" },
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-surface-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-24">
        
        {/* Header */}
        <div className="text-center space-y-4 pt-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-surface-900 tracking-tight">
            Our <span className="text-gradient">Gallery & Achievements</span>
          </h1>
          <p className="text-lg text-surface-600 max-w-2xl mx-auto">
            Explore the memorable moments, intense training sessions, and glorious victories of our academy.
          </p>
        </div>

        {/* Photo Gallery */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-surface-800 border-b-4 border-brand-500 pb-2">
              Photo Gallery
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {photos.map((src, idx) => (
              <div 
                key={idx} 
                className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 aspect-[4/3] cursor-pointer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={src} 
                  alt={`Gallery image ${idx + 1}`} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-900/80 via-surface-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-white font-bold text-lg">Training Session {idx + 1}</span>
                  <span className="text-brand-300 text-sm">Click to view full image</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Video Highlights */}
        <section>
          <h2 className="text-3xl font-bold text-surface-800 mb-8 border-b-4 border-accent-500 pb-2 inline-block">
            Video Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <div key={video.id} className="glass rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="aspect-video w-full bg-surface-200 relative">
                  <iframe 
                    className="w-full h-full"
                    src={video.url} 
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-bold text-surface-900 group-hover:text-accent-600 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-surface-500 text-sm mt-2">Latest highlights from our recent camps.</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements Section */}
        <section className="bg-surface-900 rounded-3xl p-8 md:p-12 shadow-2xl text-white relative overflow-hidden">
          {/* Decorative background gradients */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-brand-500/20 blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-accent-500/20 blur-3xl pointer-events-none"></div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center relative z-10">
            Academy <span className="text-brand-400">Achievements</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {achievements.map((item) => (
              <div key={item.id} className="glass-dark rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 text-center space-y-5">
                <div className="text-6xl drop-shadow-lg">{item.icon}</div>
                <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                <p className="text-surface-300 text-base leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
