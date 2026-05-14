import React from 'react';
import { useStore } from '@nanostores/react';
import { themeStore, type ThemeType } from '@/store/themeStore';

export const ThemeSwitcher = () => {
  const currentTheme = useStore(themeStore);

  const handleThemeChange = (theme: ThemeType) => {
    themeStore.set(theme);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 bg-card p-2 rounded-xl shadow-lg border border-border">
      <span className="text-xs font-bold text-center text-muted-foreground uppercase tracking-wider mb-1">
        Skins
      </span>
      <button
        onClick={() => handleThemeChange('fast-food')}
        className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
          currentTheme === 'fast-food' 
            ? 'bg-orange-500 text-white font-medium' 
            : 'hover:bg-muted text-foreground'
        }`}
      >
        🍔 Fast Food
      </button>
      <button
        onClick={() => handleThemeChange('tech')}
        className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
          currentTheme === 'tech' 
            ? 'bg-green-500 text-black font-medium' 
            : 'hover:bg-muted text-foreground'
        }`}
      >
        💻 Tech
      </button>
      <button
        onClick={() => handleThemeChange('bakery')}
        className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
          currentTheme === 'bakery' 
            ? 'bg-red-400 text-white font-medium' 
            : 'hover:bg-muted text-foreground'
        }`}
      >
        🍰 Bakery
      </button>
    </div>
  );
};
