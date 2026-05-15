import React from 'react';
import { useStore } from '@nanostores/react';
import { themeStore } from '@/store/themeStore';
import { FireParticles } from './menu/FireParticles';


const TechGrid = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-20">
    <div 
      className="absolute inset-0"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(0, 255, 0, 0.1) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0, 255, 0, 0.1) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px'
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80" />
  </div>
);

const BakeryDecorations = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Círculos de Bokeh suaves y lentos */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-rose-200 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-100 rounded-full blur-[120px] animate-pulse delay-700" />
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-pink-100 rounded-full blur-[80px] animate-bounce duration-[10000ms]" />
      </div>
      
      {/* Patrón sutil de puntos (más elegante) */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, #e28743 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />
    </div>
  );
};

export const ThemeEffects = () => {
  const currentTheme = useStore(themeStore);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const activeTheme = mounted ? currentTheme : 'fast-food';

  if (activeTheme === 'fast-food') return <FireParticles />;
  if (activeTheme === 'tech') return <TechGrid />;
  if (activeTheme === 'bakery') return <BakeryDecorations />;
  
  return null;
};
