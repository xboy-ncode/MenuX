import React, { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { themeStore } from '@/store/themeStore';
import { BakeryHero } from './BakeryHero';
import { TechHero } from './TechHero';
import { FastFoodHero } from './FastFoodHero';
import type { Product } from '@/types';

interface Props {
  products: Product[];
}

export const DynamicHero = ({ products }: Props) => {
  const currentTheme = useStore(themeStore);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeTheme = mounted ? currentTheme : 'fast-food';

  if (activeTheme === 'bakery') return <BakeryHero products={products} />;
  if (activeTheme === 'tech') return <TechHero products={products} />;
  if (activeTheme === 'fast-food') return <FastFoodHero products={products} />;

  return null;
};
