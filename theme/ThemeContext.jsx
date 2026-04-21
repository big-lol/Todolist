import React, { createContext, useContext, useState } from 'react';

// ─── Palettes ───────────────────────────────────────────────────────────────

export const THEMES = {
  dark: {
    name: 'dark',
    // Fonds
    bg:           '#0f0f14',
    surface:      '#1a1a24',
    surfaceAlt:   '#12121a',
    border:       '#2a2a38',
    borderFaint:  '#1e1e2a',

    // Textes
    textPrimary:  '#f0ece4',
    textSecondary:'#6b6880',
    textFaint:    '#3d3a50',

    // Accent (doré)
    accent:       '#d4a853',
    accentText:   '#0f0f14',

    // États
    done:         '#1f1a0e',
    doneBorder:   '#2a2210',
    doneText:     '#c8a96e',

    // Danger
    danger:       '#c0392b',
    dangerBg:     '#1f1212',
    dangerBorder: '#3d1a18',

    // Succès
    success:      '#6abf5e',
    successBg:    '#1a2010',
    successBorder:'#2d4a1e',

    // Edit (bleu)
    editColor:    '#7a9fd4',
    editBg:       '#1e2230',
    editBorder:   '#2e3a5c',

    // Status bar
    statusBar:    'light-content',
  },

  light: {
    name: 'light',
    // Fonds
    bg:           '#f5f3ef',
    surface:      '#ffffff',
    surfaceAlt:   '#edeae3',
    border:       '#ddd9d0',
    borderFaint:  '#e8e4dc',

    // Textes
    textPrimary:  '#1a1814',
    textSecondary:'#8a8070',
    textFaint:    '#c0b8a8',

    // Accent (doré plus foncé pour contraste)
    accent:       '#b8860b',
    accentText:   '#ffffff',

    // États
    done:         '#fdf6e3',
    doneBorder:   '#f0e0a0',
    doneText:     '#9a6e00',

    // Danger
    danger:       '#c0392b',
    dangerBg:     '#fdf0ee',
    dangerBorder: '#f0c0b8',

    // Succès
    success:      '#27ae60',
    successBg:    '#edfaf1',
    successBorder:'#b0e0c0',

    // Edit (bleu)
    editColor:    '#2e6da4',
    editBg:       '#eef4fb',
    editBorder:   '#b0d0f0',

    // Status bar
    statusBar:    'dark-content',
  },
};

// ─── Context ─────────────────────────────────────────────────────────────────

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState('dark');
  const theme = THEMES[themeName];

  const toggleTheme = () =>
    setThemeName((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider value={{ theme, themeName, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Hook d'accès au thème
export function useTheme() {
  return useContext(ThemeContext);
}
