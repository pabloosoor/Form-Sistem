import React, { createContext, useContext, useEffect, useState, useMemo, useCallback, type ReactNode } from 'react';
import type { ThemeMode } from '../types';

// Contexto del tema simplificado
interface ThemeContextType {
  themeMode: ThemeMode;
  toggleTheme: () => void;
  isAnimating: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Proveedor del contexto de tema
interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('adt');
  const [isAnimating, setIsAnimating] = useState(false);

  // Cargar tema desde localStorage al inicializar
  useEffect(() => {
    const savedThemeMode = localStorage.getItem('themeMode') as ThemeMode;
    
    if (savedThemeMode && (savedThemeMode === 'adt' || savedThemeMode === 'movistar')) {
      setThemeMode(savedThemeMode);
    }
  }, []);

  // Aplicar clases de tema al documento
  useEffect(() => {
    const root = document.documentElement;
    
    // Remover todas las clases de tema
    root.classList.remove('theme-adt', 'theme-movistar', 'dark');
    
    // Aplicar nuevas clases
    root.classList.add(`theme-${themeMode}`);
    
    // Guardar en localStorage
    localStorage.setItem('themeMode', themeMode);
  }, [themeMode]);

  const toggleTheme = useCallback(() => {
    setIsAnimating(true);
    setThemeMode(prev => prev === 'adt' ? 'movistar' : 'adt');
    
    // Resetear animación después de un tiempo
    setTimeout(() => {
      setIsAnimating(false);
    }, 300);
  }, []);

  const value: ThemeContextType = useMemo(() => ({
    themeMode,
    toggleTheme,
    isAnimating,
  }), [themeMode, isAnimating]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook personalizado para usar el contexto de tema
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  
  if (context === undefined) {
    throw new Error('useTheme debe ser usado dentro de un ThemeProvider');
  }
  
  return context;
};

// Hook para detectar si estamos en dispositivo móvil
export const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);

    return () => {
      window.removeEventListener('resize', checkIsMobile);
    };
  }, []);

  return isMobile;
};
