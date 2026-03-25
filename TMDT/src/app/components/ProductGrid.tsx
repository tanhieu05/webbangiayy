import React from "react";
import { Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ProductGrid() {
  const products = [
    {
      id: 1,
      name: "NIKE AIR MAX 270",
      price: "$150",
      image: "https://images.unsplash.com/photo-1649920566440-eb5678255340?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VyJTIwaXNvbGF0ZWR8ZW58MXx8fHwxNzczMzIxMTI2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: 2,
      name: "ADIDAS ULTRABOOST",
      price: "$180",
      image: "https://images.unsplash.com/photo-1593548826648-0357b8c884a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHJ1bm5pbmclMjBzaG9lJTIwaXNvbGF0ZWR8ZW58MXx8fHwxNzczMzIzMjg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: 3,
      name: "PUMA RS-X",
      price: "$130",
      image: "https://images.unsplash.com/photo-1583979365152-173a8f14181b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHNuZWFrZXIlMjBpc29sYXRlZHxlbnwxfHx8fDE3NzMzMjMyODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: 4,
      name: "NIKE AIR MAX 270",
      price: "$150",
      image: "https://images.unsplash.com/photo-1589429203249-689308b0414e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9lJTIwaXNvbGF0ZWR8ZW58MXx8fHwxNzczMzIzMjk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: 5,
      name: "ADIDAS ULTRABOOST",
      price: "$180",
      image: "https://images.unsplash.com/photo-1642769512179-0a0a1edce4af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNuZWFrZXIlMjBpc29sYXRlZHxlbnwxfHx8fDE3NzMzMjMyODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: 6,
      name: "PUMA RS-X",
      price: "$130",
      image: "https://images.unsplash.com/photo-1559050993-d4e4fbf11769?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VyJTIwc3R1ZGlvJTIwbGlnaHRpbmd8ZW58MXx8fHwxNzczMzIzMjk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    }
  ];

  return (
    <section className="w-full max-w-[1440px] mx-auto px-8 md:px-16 lg:px-24 pb-24 bg-white">
      <div className="flex flex-col mb-10">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">
          Product Grid
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="group flex flex-col bg-white border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-300 rounded-xl p-4 cursor-pointer relative"
          >
            {/* Wishlist Button */}
            <button className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
              <Heart size={20} strokeWidth={2} />
            </button>
            
            {/* Image Container */}
            <div className="w-full h-56 bg-transparent flex flex-col items-center justify-center p-6 mb-4 relative overflow-hidden group-hover:scale-105 transition-transform duration-500 ease-out">
              <div className="w-full h-full relative z-10">
                <ImageWithFallback 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
              <div className="absolute -bottom-2 w-[70%] h-4 bg-black/10 rounded-[100%] blur-md group-hover:w-[60%] transition-all duration-500 pointer-events-none"></div>
            </div>
            
            {/* Info */}
            <div className="flex flex-col mt-auto space-y-3">
              <div className="flex flex-col">
                <h3 className="text-[13px] font-bold text-gray-900 tracking-widest uppercase mb-1">
                  {product.name}
                </h3>
                <p className="text-base font-black text-gray-900">
                  {product.price}
                </p>
              </div>
              
              <button className="w-full py-3 bg-black text-white text-[11px] font-bold tracking-widest uppercase rounded-lg hover:bg-gray-800 transition-colors active:scale-[0.98]">
                THÊM VÀO GIỎ
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
