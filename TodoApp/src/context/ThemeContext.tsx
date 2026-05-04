import React, { createContext, useState, useContext, useEffect } from 'react';
import type { Theme } from './types';


const ThemeContext = createContext<{theme: Theme, toggleTheme: () => void} | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>((localStorage.getItem('theme') as Theme) || 'light');

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.body.className = theme; // Seedha body par class lagao CSS ke liye
  }, [theme]);

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext)!;