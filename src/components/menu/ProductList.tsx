import React, { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { themeStore } from '@/store/themeStore';
import { ProductCard } from './ProductCard';
import { Sparkles } from "lucide-react";
import type { Product } from '@/types';

interface Props {
  products: Product[];
}

export const ProductList = ({ products }: Props) => {
  const currentTheme = useStore(themeStore);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeTheme = mounted ? currentTheme : 'fast-food';

  // Filtrar productos por el theme actual (businessType)
  // Si no tienen businessType (antiguos), los asignamos por defecto a 'fast-food'
  const filteredProducts = products.filter(p => {
    const type = p.businessType || 'fast-food';
    return type === activeTheme;
  });

  // Agrupar por categorías
  const grouped = filteredProducts.reduce((acc, product) => {
    const cat = product.category || "General";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(product);
    return acc;
  }, {} as Record<string, Product[]>);

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-12">
        <p>No hay productos disponibles para esta skin ({activeTheme}).</p>
        <p className="text-sm mt-2">Añade productos en Sanity con este Tipo de Negocio.</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {Object.entries(grouped).map(([category, items]) => (
        <section key={category}>
          <div className="flex items-center gap-4 mb-8">
            {activeTheme === 'tech' ? (
              <h2 className="text-xl font-mono font-bold text-primary flex items-center gap-2">
                <span className="bg-primary text-black px-1">DIRECTORY</span>
                <span className="opacity-70">/root/</span>{category.toUpperCase()}
              </h2>
            ) : activeTheme === 'bakery' ? (
              <div className="flex flex-col items-center w-full">
                <h2 className="text-4xl font-['Dancing_Script'] font-bold text-rose-500">
                  {category}
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <div className="h-[1px] w-12 bg-rose-200" />
                  <Sparkles className="h-3 w-3 text-rose-300" />
                  <div className="h-[1px] w-12 bg-rose-200" />
                </div>
              </div>
            ) : (
              <h2 className="text-2xl font-['Bebas_Neue'] tracking-widest text-primary border-l-4 border-destructive pl-4 uppercase">
                {category}
              </h2>
            )}
            {activeTheme !== 'bakery' && <div className="h-px bg-border/30 flex-grow" />}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((product) => (
              <ProductCard key={product.sku || product._id} product={product} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
