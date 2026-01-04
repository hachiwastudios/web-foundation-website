import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

const themes = [
  { value: 'default', label: 'Default (Light)' },
  { value: 'dark', label: 'Dark' },
  { value: 'portfolio', label: 'Portfolio' },
  { value: 'girly', label: 'Girly' },
  { value: 'gaming', label: 'Gaming' },
  { value: 'hacker', label: 'Hacker' },
  { value: 'corporate', label: 'Corporate' },
  { value: 'nature', label: 'Nature' },
  { value: 'creative', label: 'Creative' },
  { value: 'minimal', label: 'Minimal' },
  { value: 'sunset', label: 'Sunset' },
  { value: 'tech', label: 'Tech' },
  { value: 'pastel', label: 'Pastel' },
  { value: 'ocean', label: 'Ocean' },
  { value: 'retro', label: 'Retro' },
];

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    return localStorage.getItem('hachiwa-theme') || 'default';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('hachiwa-theme', theme);
  }, [theme]);

  const setTheme = (newTheme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
