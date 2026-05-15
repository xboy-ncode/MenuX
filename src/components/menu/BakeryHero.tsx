import React, { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { urlFor } from '../../lib/sanity';
import type { Product } from '../../types';
import { Button } from '../ui/button';
import { addCartItem } from '../../store/cart';
import { Sparkles, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  products: Product[];
}

export const BakeryHero = ({ products }: Props) => {
  const featured = products.filter(p => p.featured && p.businessType === 'bakery');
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
      <div className="overflow-hidden rounded-3xl bg-rose-50 border-4 border-white shadow-2xl" ref={emblaRef}>
        <div className="flex">
          {featured.map((product) => (
            <div key={product._id} className="flex-[0_0_100%] min-w-0 relative h-[400px] md:h-[500px] flex items-center">
              {/* Imagen de fondo con gradiente */}
              <div className="absolute inset-0">
                <img
                  src={urlFor(product.image).width(1200).height(600).url()}
                  alt={product.name}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-rose-50 via-rose-50/80 to-transparent" />
              </div>

              {/* Contenido */}
              <div className="relative z-10 px-8 md:px-16 max-w-2xl lg:max-w-3xl">
                <div className="flex items-center gap-2 text-rose-400 mb-4 animate-bounce">
                  <Sparkles size={20} />
                  <span className="uppercase tracking-[0.3em] text-xs font-bold font-['Montserrat']">Recomendación del Chef</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-['Dancing_Script'] font-black text-rose-600 leading-tight mb-6 max-w-[90%] break-words">
                  {product.name}
                </h2>
                
                <p className="text-rose-900/70 text-lg md:text-xl font-light italic mb-8 line-clamp-3 max-w-xl">
                  "{product.description || "Descubre el sabor único de nuestra repostería artesanal."}"
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  <Button 
                    onClick={() => addCartItem(product)}
                    className="bg-rose-500 hover:bg-rose-600 text-white rounded-full px-8 py-6 text-lg font-bold shadow-xl shadow-rose-200"
                  >
                    <ShoppingBag className="mr-2 h-5 w-5" /> ¡Probar ahora!
                  </Button>
                  
                  <div className="text-3xl font-['Dancing_Script'] font-bold text-rose-800">
                    ${product.price}
                  </div>
                </div>
              </div>

              {/* Decoración extra */}
              <div className="absolute bottom-4 right-8 opacity-20 hidden md:block">
                 <span className="font-['Dancing_Script'] text-8xl text-rose-900">Sweet</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Botones de Navegación (Solo para PC/Desktop) */}
      <button 
        onClick={scrollPrev}
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center rounded-full bg-white/80 text-rose-500 shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100 z-20"
      >
        <ChevronLeft size={32} />
      </button>

      <button 
        onClick={scrollNext}
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center rounded-full bg-white/80 text-rose-500 shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100 z-20"
      >
        <ChevronRight size={32} />
      </button>
      
      {/* Indicadores */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {featured.map((_, i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-rose-300" />
        ))}
      </div>
    </div>
  );
};
