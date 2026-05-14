import React from 'react';
import { useStore } from '@nanostores/react';
import { themeStore } from '@/store/themeStore';
import { ProductCard } from './ProductCard';
import type { Product } from '@/types';

interface Props {
  products: Product[];
}

export const ProductList = ({ products }: Props) => {
  const currentTheme = useStore(themeStore);

  // Filtrar productos por el theme actual (businessType)
  // Si no tienen businessType (antiguos), los asignamos por defecto a 'fast-food'
  const filteredProducts = products.filter(p => {
    const type = p.businessType || 'fast-food';
    return type === currentTheme;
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
        <p>No hay productos disponibles para esta skin ({currentTheme}).</p>
        <p className="text-sm mt-2">Añade productos en Sanity con este Tipo de Negocio.</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {Object.entries(grouped).map(([category, items]) => (
        <section key={category}>
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-2xl font-bold text-primary uppercase border-l-4 border-destructive pl-4">
              {category}
            </h2>
            <div className="h-px bg-border flex-grow" />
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
