import React from 'react';
import { useStore } from '@nanostores/react';
import { themeStore } from '@/store/themeStore';
import { FireParticles } from './menu/FireParticles';

// Confetti para bakery
import confetti from 'canvas-confetti';
import { useEffect } from 'react';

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
  useEffect(() => {
    // Lanzar confeti suavemente de vez en cuando
    const interval = setInterval(() => {
      confetti({
        particleCount: 15,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ffb7b2', '#e28743', '#ffffff']
      });
      confetti({
        particleCount: 15,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ffb7b2', '#e28743', '#ffffff']
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-10">
      {/* Patrón sutil de puntos */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, #e28743 2px, transparent 2px)',
          backgroundSize: '30px 30px'
        }}
      />
    </div>
  );
};

export const ThemeEffects = () => {
  const theme = useStore(themeStore);

  if (theme === 'fast-food') return <FireParticles />;
  if (theme === 'tech') return <TechGrid />;
  if (theme === 'bakery') return <BakeryDecorations />;
  
  return null;
};
