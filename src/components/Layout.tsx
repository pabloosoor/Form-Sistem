import React, { type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';
import ThemeToggle from './ThemeToggle';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { themeMode, isAnimating } = useTheme();

  return (
    <motion.div 
      className="min-h-screen transition-colors duration-500 bg-white dark:bg-gray-900"
      initial={false}
    >
      {/* Fondo con gradiente animado */}
      <motion.div
        className="fixed inset-0 pointer-events-none"
        animate={{
          background: themeMode === 'adt'
            ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(29, 78, 216, 0.1) 100%)'
            : 'linear-gradient(135deg, rgba(34, 197, 94, 0.05) 0%, rgba(21, 128, 61, 0.1) 100%)'
        }}
        transition={{ duration: 0.8 }}
      />

      {/* Header */}
      <header className="relative z-50 bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 shadow-lg backdrop-saturate-150">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo/Título */}
            <AnimatePresence mode="wait">
              <motion.div
                key={themeMode}
                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.95 }}
                transition={{ 
                  duration: 0.4,
                  type: "spring",
                  stiffness: 300,
                  damping: 30
                }}
                className="flex items-center space-x-3"
              >
                <motion.img
                  src={themeMode === 'adt' ? '/ADT.svg' : '/MOVISTAR.svg'}
                  alt={themeMode === 'adt' ? 'ADT Logo' : 'Movistar Logo'}
                  className="w-16 h-10 object-contain"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                />
                <div>
                <motion.h1
                  className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  Sistema de Clientes
                </motion.h1>
                <motion.p
                  className="text-sm text-gray-600 dark:text-gray-300"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {themeMode === 'adt' ? 'ADT Security' : 'Movistar'}
                </motion.p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Toggle de temas */}
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${themeMode}-${isAnimating}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ 
              duration: 0.4,
              ease: "easeInOut"
            }}
            className="w-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-auto bg-gray-50/50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center">
            <motion.p
              className="text-sm text-gray-600 dark:text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              © 2025 desarrollado por Zeit
            </motion.p>
          </div>
        </div>
      </footer>

      {/* Overlay de animación global */}
      <AnimatePresence>
        {isAnimating && (
          <motion.div
            className="fixed inset-0 bg-black/10 pointer-events-none z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Layout;
