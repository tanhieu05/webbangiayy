import React from "react";
import { ShoppingCart, Search } from "lucide-react";

export function Header() {
  return (
    <header className="w-full bg-white sticky top-0 z-50 shadow-sm border-b border-gray-50">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between py-6 px-8 md:px-16 lg:px-24">
        <div className="flex items-center">
          <span className="font-black text-2xl tracking-tight text-gray-900">
            SNEAKERHEAD
          </span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8 font-bold text-xs tracking-[0.15em] text-gray-800 uppercase">
          <a href="#" className="hover:text-orange-500 transition-colors py-2 border-b-2 border-transparent hover:border-orange-500">MEN</a>
          <a href="#" className="hover:text-orange-500 transition-colors py-2 border-b-2 border-transparent hover:border-orange-500">WOMEN</a>
          <a href="#" className="hover:text-orange-500 transition-colors py-2 border-b-2 border-transparent hover:border-orange-500">COLLECTIONS</a>
          <a href="#" className="hover:text-orange-500 transition-colors py-2 border-b-2 border-transparent hover:border-orange-500">SALE</a>
        </nav>

        <div className="flex items-center space-x-6">
          <button className="relative p-2 text-gray-900 hover:text-orange-500 transition-colors group">
            <ShoppingCart size={22} strokeWidth={2.5} />
            <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white shadow-sm group-hover:scale-110 transition-transform">
              0
            </span>
          </button>
          <button className="p-2 text-gray-900 hover:text-orange-500 transition-colors">
            <Search size={22} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </header>
  );
}
