import React, { useEffect, useState, createContext, useContext } from 'react';
import { Theme, themes, applyTheme } from '../utils/themes';
interface ThemeContextType {
  currentTheme: Theme;
  setTheme: (themeId: string) => void;
  availableThemes: Theme[];
}
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
export function ThemeProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(() => {
    const savedThemeId = localStorage.getItem('theme');
    return themes.find(t => t.id === savedThemeId) || themes[0];
  });
  useEffect(() => {
    applyTheme(currentTheme);
  }, [currentTheme]);
  const setTheme = (themeId: string) => {
    const theme = themes.find(t => t.id === themeId);
    if (theme) {
      setCurrentTheme(theme);
      localStorage.setItem('theme', themeId);
    }
  };
  return <ThemeContext.Provider value={{
    currentTheme,
    setTheme,
    availableThemes: themes
  }}>
      {children}
    </ThemeContext.Provider>;
}
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}