import { atom } from 'nanostores';

export type ThemeType = 'fast-food' | 'tech' | 'bakery';

// Función que lee el tema inicial de forma síncrona
const getInitialTheme = (): ThemeType => {
  if (typeof window === 'undefined') return 'fast-food'; // SSR fallback
  
  const stored = localStorage.getItem('demo-theme');
  if (stored === 'tech' || stored === 'bakery' || stored === 'fast-food') {
    return stored as ThemeType;
  }
  return 'fast-food'; // default
};

// Inicializa la store con el valor correcto desde el principio
export const themeStore = atom<ThemeType>(getInitialTheme());

// Listener que sincroniza con localStorage y aplica el atributo de tema
if (typeof window !== 'undefined') {
  themeStore.listen((theme) => {
    localStorage.setItem('demo-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  });

  // Aplicar el tema inicial inmediatamente (evita desfase en hidratación)
  const initial = themeStore.get();
  document.documentElement.setAttribute('data-theme', initial);
}
