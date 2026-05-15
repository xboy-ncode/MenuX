import React, { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { urlFor } from '../../lib/sanity';
import type { Product } from '../../types';
import { Button } from '../ui/button';
import { addCartItem } from '../../store/cart';
import { Flame, ShoppingBag, ChevronLeft, ChevronRight, Utensils } from 'lucide-react';

interface Props {
  products: Product[];
}

export const FastFoodHero = ({ products }: Props) => {
  const featured = products.filter(p => p.featured && p.businessType === 'fast-food');
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 8000, stopOnInteraction: false })]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollPrev();
      const autoplay = emblaApi.plugins()?.autoplay;
      if (autoplay) autoplay.reset();
    }
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollNext();
      const autoplay = emblaApi.plugins()?.autoplay;
      if (autoplay) autoplay.reset();
    }
  }, [emblaApi]);

  if (featured.length === 0) return null;

  return (
    <div className="relative mb-16 group">
      {/* Background Decorative Rings */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-red-600/10 rounded-full blur-3xl" />

      <div className="overflow-hidden rounded-[2.5rem] bg-orange-50 border-8 border-white shadow-[0_20px_50px_rgba(234,88,12,0.15)]" ref={emblaRef}>
        <div className="flex">
          {featured.map((product) => (
            <div key={product._id} className="flex-[0_0_100%] min-w-0 relative h-[450px] md:h-[550px] flex items-center">
              {/* Product Image Section (Right Side on Desktop) */}
              <div className="absolute inset-0 md:left-1/2 md:w-1/2 overflow-hidden">
                <img
                  src={urlFor(product.image).width(1200).height(800).url()}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-orange-50 via-orange-50/20 to-transparent md:from-orange-50 md:via-transparent md:to-transparent" />
              </div>

              {/* Content Section (Left Side) */}
              <div className="relative z-10 px-8 md:px-20 max-w-2xl lg:max-w-3xl bg-orange-50/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none h-full flex flex-col justify-center">
                <div className="flex items-center gap-3 bg-red-600 text-white w-fit px-4 py-1 rounded-full mb-6 animate-bounce">
                  <Flame size={18} fill="currentColor" />
                  <span className="uppercase tracking-tighter text-sm font-black italic">HOT & FRESH</span>
                </div>
                
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-['Bebas_Neue'] text-orange-950 leading-[0.8] mb-6 uppercase italic tracking-tighter drop-shadow-sm max-w-[90%] break-words">
                  {product.name}
                </h2>
                
                <p className="text-orange-900/80 text-lg md:text-xl lg:text-2xl font-['Montserrat'] font-bold mb-10 max-w-xl leading-tight line-clamp-3">
                  {product.description || "The ultimate flavor explosion you've been waiting for. Get it while it's hot!"}
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  <Button 
                    onClick={() => addCartItem(product)}
                    className="bg-red-600 hover:bg-red-700 text-white rounded-2xl px-10 py-8 text-2xl font-black italic tracking-tighter shadow-xl shadow-red-200 transform hover:scale-105 transition-all"
                  >
                    ORDER NOW!
                  </Button>
                  
                  <div className="flex flex-col">
                    <span className="text-red-600 font-black text-xl italic line-through opacity-50">$ {Math.round(product.price * 1.2)}</span>
                    <span className="text-5xl font-black text-orange-600 drop-shadow-sm">
                      ${product.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Background badge */}
              <div className="absolute top-10 right-10 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center rotate-12 border-4 border-dashed border-white shadow-lg hidden md:flex">
                 <span className="font-black text-orange-950 text-xl text-center leading-none tracking-tighter">MEGA<br/>DEAL</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation buttons */}
      <button 
        onClick={scrollPrev}
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 items-center justify-center rounded-2xl bg-white text-orange-600 shadow-2xl hover:bg-orange-600 hover:text-white transition-all transform hover:rotate-6 z-20"
      >
        <ChevronLeft size={36} strokeWidth={3} />
      </button>

      <button 
        onClick={scrollNext}
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 items-center justify-center rounded-2xl bg-white text-orange-600 shadow-2xl hover:bg-orange-600 hover:text-white transition-all transform hover:-rotate-6 z-20"
      >
        <ChevronRight size={36} strokeWidth={3} />
      </button>
    </div>
  );
};
