import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({
  theme: 'dark',
  toggleTheme: () => {},
  setTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState('dark');
  const [themeReady, setThemeReady] = useState(false);
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('yoann_dev_theme');
      if (savedTheme === 'light' || savedTheme === 'dark') setThemeState(savedTheme);
    } catch {
      // Ignore storage access restrictions
    }
    setThemeReady(true);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    if (themeReady) {
      try { localStorage.setItem('yoann_dev_theme', theme); } catch {
        // Ignore storage access restrictions
      }
    }
  }, [theme, themeReady]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

