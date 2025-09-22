import React, { createContext, useState, useEffect, useContext } from 'react';

const themes = {
  overworldDay: {
    name: 'overworldDay',
    background: "url('https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/bg-texture-stone.png')",
    textColor: 'text-white',
    accentColor: 'text-green-400',
    borderColor: '#333', // For pixel-border
    // Add other specific styles as needed
  },
  nether: {
    name: 'nether',
    background: "url('https://www.minecraft.net/content/dam/minecraft/backgrounds/nether-update-bg.jpg')", // Using a more specific Nether background
    textColor: 'text-red-300',
    accentColor: 'text-orange-500',
    borderColor: '#6a040f', // Darker red for nether pixel-border
    // Add other specific styles as needed
  },
};

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('minecraftTheme');
    return savedTheme && themes[savedTheme] ? themes[savedTheme] : themes.overworldDay;
  });

  useEffect(() => {
    localStorage.setItem('minecraftTheme', theme.name);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme.name === 'overworldDay' ? themes.nether : themes.overworldDay
    );
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
