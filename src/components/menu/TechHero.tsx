import React, { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { urlFor } from '../../lib/sanity';
import type { Product } from '../../types';
import { Button } from '../ui/button';
import { addCartItem } from '../../store/cart';
import { Cpu, ShoppingBag, ChevronLeft, ChevronRight, Zap } from 'lucide-react';

interface Props {
  products: Product[];
}

export const TechHero = ({ products }: Props) => {
  const featured = products.filter(p => p.featured && p.businessType === 'tech');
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
      <div className="overflow-hidden rounded-3xl bg-slate-900 border-2 border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.2)]" ref={emblaRef}>
        <div className="flex">
          {featured.map((product) => (
            <div key={product._id} className="flex-[0_0_100%] min-w-0 relative h-[400px] md:h-[500px] flex items-center overflow-hidden">
              {/* Background with tech elements */}
              <div className="absolute inset-0 z-0">
                <img
                  src={urlFor(product.image).width(1200).height(600).url()}
                  alt={product.name}
                  className="w-full h-full object-cover opacity-40 mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent" />
                
                {/* Circuit board pattern overlay effect could be here if we had a pattern */}
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
              </div>

              {/* Content */}
              <div className="relative z-10 px-8 md:px-16 max-w-2xl lg:max-w-3xl">
                <div className="flex items-center gap-2 text-green-400 mb-4">
                  <div className="p-2 bg-green-500/10 rounded-lg border border-green-500/20">
                    <Cpu size={20} className="animate-pulse" />
                  </div>
                  <span className="uppercase tracking-[0.4em] text-[10px] font-bold font-['IBM_Plex_Mono']">Next-Gen Tech Featured</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-['Outfit'] font-black text-white leading-tight mb-6 tracking-tighter max-w-[90%] break-words">
                  {product.name}
                  <span className="text-green-500 block text-xl md:text-2xl mt-2 font-['IBM_Plex_Mono'] tracking-widest opacity-80">v2.0 RELEASE</span>
                </h2>
                
                <p className="text-slate-400 text-lg md:text-xl font-light mb-8 line-clamp-3 max-w-xl">
                  {product.description || "Experimental hardware designed for peak performance and efficiency."}
                </p>

                <div className="flex flex-wrap items-center gap-8">
                  <Button 
                    onClick={() => addCartItem(product)}
                    className="bg-green-600 hover:bg-green-500 text-white rounded-none border-b-4 border-green-800 hover:border-green-600 px-10 py-7 text-lg font-bold transition-all transform hover:-translate-y-1 active:translate-y-0 shadow-[0_10px_20px_rgba(22,163,74,0.3)]"
                  >
                    <Zap className="mr-2 h-5 w-5 fill-current" /> DEPLOY NOW
                  </Button>
                  
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 font-['IBM_Plex_Mono']">ESTIMATED_VALUE</span>
                    <span className="text-4xl font-['IBM_Plex_Mono'] font-bold text-green-400">
                      ${product.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative side element */}
              <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-green-500/10 to-transparent pointer-events-none" />
              <div className="absolute top-10 right-10 opacity-5 hidden md:block">
                 <span className="font-['IBM_Plex_Mono'] text-7xl lg:text-9xl text-white select-none">SYSTEM_OVERRIDE</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Controls */}
      <button 
        onClick={scrollPrev}
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center bg-slate-900/80 text-green-400 border border-green-500/30 backdrop-blur-md shadow-lg hover:bg-green-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 z-20"
      >
        <ChevronLeft size={28} />
      </button>

      <button 
        onClick={scrollNext}
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center bg-slate-900/80 text-green-400 border border-green-500/30 backdrop-blur-md shadow-lg hover:bg-green-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 z-20"
      >
        <ChevronRight size={28} />
      </button>
      
      {/* Progress Bars */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {featured.map((_, i) => (
          <div key={i} className="w-8 h-1 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 w-full opacity-50" />
          </div>
        ))}
      </div>
    </div>
  );
};
