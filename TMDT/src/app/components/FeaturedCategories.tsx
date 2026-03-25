import React from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function FeaturedCategories() {
  const categories = [
    {
      title: "RUNNING",
      image: "https://images.unsplash.com/photo-1575480110840-994d540a9f70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwcGVyc29ufGVufDF8fHx8MTc3MzMyMzI4N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white drop-shadow-md group-hover:scale-110 transition-transform">
          <path d="M4 16v-2.38C4 11.5 6.28 9.58 8.64 9.35l.74-.05c2.42-.18 4.79 1.15 5.8 3.32l1.6 3.4c.54 1.15 1.74 1.83 3.02 1.83h.2c1.1 0 2-.9 2-2v0c0-1.1-.9-2-2-2h-1c-.55 0-1-.45-1-1v0c0-.55.45-1 1-1h2.5c1.38 0 2.5 1.12 2.5 2.5v1.5c0 1.93-1.57 3.5-3.5 3.5h-4.35c-1.58 0-3.05-.82-3.92-2.15l-1.3-2c-.44-.68-1.2-1.05-2.02-.95l-1.63.18C6.18 15.54 5 16.66 5 18v2H2v-2c0-1.1.9-2 2-2z" />
          <path d="M12 5h-2" />
          <path d="M11 2h-3" />
          <path d="M10 8H7" />
        </svg>
      )
    },
    {
      title: "BASKETBALL",
      image: "https://images.unsplash.com/photo-1585071258252-369a36d89e30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwcGxheWVyfGVufDF8fHx8MTc3MzI0NDE4OXww&ixlib=rb-4.1.0&q=80&w=1080",
      icon: (
        <div className="flex flex-col items-center space-y-2">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white drop-shadow-md group-hover:scale-110 transition-transform">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20" />
            <path d="M12 2a14.5 14.5 0 0 1 0 20" />
            <path d="M2 12h20" />
            <path d="M3.5 6.5l17 11" />
            <path d="M3.5 17.5l17-11" />
          </svg>
        </div>
      )
    },
    {
      title: "CASUAL",
      image: "https://images.unsplash.com/photo-1565378074766-195b0fee6024?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MXx8fHwxNzczMzIzMjg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: (
        <div className="flex flex-col items-center space-y-4">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white drop-shadow-md group-hover:scale-110 transition-transform">
            <path d="M20.38 3.46 16 2a8.5 8.5 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
          </svg>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white drop-shadow-md group-hover:scale-110 transition-transform">
            <path d="M20 16v-2.38c0-1.63-1.07-3.08-2.63-3.46l-4.74-.95c-.88-.18-1.78-.18-2.66 0l-4.74.95C3.67 10.54 2.6 11.99 2.6 13.62V16h18Z" />
            <path d="M2.6 16h18.8c.33 0 .6.27.6.6v.8c0 1.99-1.61 3.6-3.6 3.6H6.6C4.61 21 3 19.39 3 17.4v-.8c0-.33.27-.6.6-.6Z" />
          </svg>
        </div>
      )
    }
  ];

  return (
    <section className="w-full max-w-[1440px] mx-auto px-8 md:px-16 lg:px-24 py-16 bg-white">
      <h2 className="text-3xl font-black mb-10 text-gray-900 tracking-tight">
        Featured Categories
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((cat, idx) => (
          <div 
            key={idx} 
            className="group relative h-[360px] md:h-[420px] lg:h-[480px] rounded-2xl overflow-hidden cursor-pointer"
          >
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
              <ImageWithFallback 
                src={cat.image} 
                alt={cat.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-500"></div>
            
            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-between py-12 px-6 text-center">
              <h3 className="text-white text-2xl lg:text-3xl font-bold tracking-widest drop-shadow-lg uppercase">
                {cat.title}
              </h3>
              <div className="mb-8">
                {cat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
