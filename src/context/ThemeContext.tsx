// "import type" kullanarak kuralı karşılıyoruz
import { createContext, useContext, useState, type ReactNode } from 'react';

export const themeOptions = {
  Cyan: { 
    bg: 'bg-slate-950', 
    accent: 'border-cyan-500', 
    text: 'text-cyan-500', 
    bgAccent: 'bg-cyan-500' 
  },
  // Mavi aynı kalıyor, biraz daha vurgulu hale getirdik
  Violet: { 
    bg: 'bg-[#0a0a12]', // Çok koyu, neredeyse siyaha yakın bir lacivert-mor taban
    accent: 'border-violet-900', // Vurgu çok daha koyu, derin bir mor
    text: 'text-violet-500', // Yazı rengi parlasın ama zemin koyu olsun
    bgAccent: 'bg-violet-900' 
  },
  // Yeşil zaten koyuydu, aynı kalıyor
  Toxic: { 
    bg: 'bg-[#050a05]', 
    accent: 'border-emerald-900', 
    text: 'text-emerald-700', 
    bgAccent: 'bg-emerald-900' 
  },
};

export type Theme = typeof themeOptions.Cyan;

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  themeOptions: typeof themeOptions;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(themeOptions.Cyan);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeOptions }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};