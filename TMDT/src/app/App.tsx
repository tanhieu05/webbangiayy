import React from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { FeaturedCategories } from "./components/FeaturedCategories";
import { ProductGrid } from "./components/ProductGrid";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-orange-500 selection:text-white flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <FeaturedCategories />
        <ProductGrid />
      </main>

      {/* Footer minimal just to balance page */}
      <footer className="w-full bg-gray-50 border-t border-gray-100 py-12">
        <div className="max-w-[1440px] mx-auto px-8 md:px-16 lg:px-24 flex flex-col md:flex-row items-center justify-between">
          <span className="font-black text-xl tracking-tight text-gray-900 mb-4 md:mb-0">
            SNEAKERHEAD
          </span>
          <div className="flex space-x-6 text-sm font-semibold text-gray-500 uppercase tracking-widest">
            <a
              href="#"
              className="hover:text-orange-500 transition-colors"
            >
              Về chúng tôi
            </a>
            <a
              href="#"
              className="hover:text-orange-500 transition-colors"
            >
              Liên hệ
            </a>
            <a
              href="#"
              className="hover:text-orange-500 transition-colors"
            >
              Chính sách
            </a>
          </div>
          <p className="text-gray-400 text-xs mt-6 md:mt-0 font-medium tracking-wide">
            © {new Date().getFullYear()} SNEAKERHEAD. All
            rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}