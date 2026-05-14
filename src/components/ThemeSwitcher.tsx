import React from 'react';
import { useStore } from '@nanostores/react';
import { themeStore, type ThemeType } from '@/store/themeStore';
import { Flame, Terminal, CakeSlice } from "lucide-react";

export const ThemeSwitcher = () => {
  const currentTheme = useStore(themeStore);

  const handleThemeChange = (theme: ThemeType) => {
    themeStore.set(theme);
  };

  return (
    <div className="fixed bottom-28 right-4 z-50 flex flex-col gap-2 bg-card p-2 rounded-xl shadow-lg border border-border animate-in fade-in slide-in-from-right-4 duration-500">
      <span className="text-xs font-bold text-center text-muted-foreground uppercase tracking-wider mb-1">
        Skins
      </span>
      <button
        onClick={() => handleThemeChange('fast-food')}
        className={`px-3 py-1.5 text-sm rounded-md transition-all flex items-center gap-2 ${
          currentTheme === 'fast-food' 
            ? 'bg-orange-500 text-white font-medium shadow-md shadow-orange-500/20' 
            : 'hover:bg-muted text-foreground opacity-70 hover:opacity-100'
        }`}
      >
        <Flame size={16} /> Fast Food
      </button>
      <button
        onClick={() => handleThemeChange('tech')}
        className={`px-3 py-1.5 text-sm rounded-md transition-all flex items-center gap-2 ${
          currentTheme === 'tech' 
            ? 'bg-green-500 text-black font-medium shadow-md shadow-green-500/20' 
            : 'hover:bg-muted text-foreground opacity-70 hover:opacity-100'
        }`}
      >
        <Terminal size={16} /> Tech
      </button>
      <button
        onClick={() => handleThemeChange('bakery')}
        className={`px-3 py-1.5 text-sm rounded-md transition-all flex items-center gap-2 ${
          currentTheme === 'bakery' 
            ? 'bg-rose-500 text-white font-medium shadow-md shadow-rose-500/20' 
            : 'hover:bg-muted text-foreground opacity-70 hover:opacity-100'
        }`}
      >
        <CakeSlice size={16} /> Bakery
      </button>
    </div>
  );
};
