import React from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative w-full bg-[#f9f9f9] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16 lg:px-24 py-16 lg:py-32 flex flex-col md:flex-row items-center justify-between">
        <div className="w-full md:w-1/2 z-10 flex flex-col items-start mb-12 md:mb-0">
          <h1 className="text-4xl md:text-5xl lg:text-[64px] font-black leading-[1.1] text-gray-900 uppercase tracking-tighter mb-4">
            KHÁM PHÁ BỘ<br />SƯU TẬP MỚI
          </h1>
          <p className="text-gray-700 font-bold uppercase tracking-widest text-sm lg:text-base mb-8 border-b-2 border-transparent hover:border-orange-500 transition-colors inline-block">
            Năng động - Thời thượng - Đẳng cấp
          </p>
          <button className="bg-[#ff5a22] hover:bg-[#e04f1d] text-white px-8 py-3.5 rounded-full font-bold uppercase tracking-wider text-sm transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-orange-500/30">
            SHOP NOW
          </button>
        </div>

        <div className="w-full md:w-1/2 relative flex justify-center items-center h-[300px] md:h-[450px]">
          {/* Faux leaf shadow / decoration */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-green-900/5 rounded-full blur-3xl opacity-50 pointer-events-none mix-blend-multiply" />
          
          <div className="relative w-full max-w-[550px] flex flex-col items-center group">
            <div className="transform -rotate-6 group-hover:rotate-0 transition-transform duration-700 relative z-10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1649920566440-eb5678255340?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VyJTIwaXNvbGF0ZWR8ZW58MXx8fHwxNzczMzIxMTI2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Featured Sneaker"
                className="w-full h-auto object-contain mix-blend-multiply scale-110"
              />
            </div>
            {/* Faux shadow below the shoe since mix-blend doesn't work with CSS drop-shadow on jpgs */}
            <div className="absolute -bottom-8 w-[70%] h-8 bg-black/20 rounded-[100%] blur-xl group-hover:w-[60%] group-hover:bg-black/15 transition-all duration-700 pointer-events-none"></div>
          </div>
        </div>
      </div>
      
      {/* Pagination dots */}
      <div className="absolute bottom-8 left-0 w-full flex justify-center space-x-3">
        <span className="w-2.5 h-2.5 rounded-full bg-gray-900"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-gray-300 cursor-pointer hover:bg-gray-400"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-gray-300 cursor-pointer hover:bg-gray-400"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-gray-300 cursor-pointer hover:bg-gray-400"></span>
      </div>
    </section>
  );
}
