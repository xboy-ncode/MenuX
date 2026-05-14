import { atom } from 'nanostores';

export type ThemeType = 'fast-food' | 'tech' | 'bakery';

// Get initial theme from localStorage if available, or default to fast-food
const getInitialTheme = (): ThemeType => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('demo-theme');
    if (stored === 'fast-food' || stored === 'tech' || stored === 'bakery') {
      return stored;
    }
  }
  return 'fast-food';
};

export const themeStore = atom<ThemeType>(getInitialTheme());

// Listen for changes and update localStorage and HTML attribute
if (typeof window !== 'undefined') {
  themeStore.listen((theme) => {
    localStorage.setItem('demo-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  });
}
