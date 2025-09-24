import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';
import { Zap, Wifi } from 'lucide-react';

const ThemeToggle: React.FC = () => {
  const { themeMode, toggleTheme, isAnimating } = useTheme();

  return (
    <motion.div
      className="relative bg-gray-200 rounded-full p-1 shadow-inner"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.button
        onClick={toggleTheme}
        className="relative flex items-center w-20 h-10 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500/50 overflow-hidden"
        aria-label={`Cambiar a modo ${themeMode === 'adt' ? 'Movistar' : 'ADT'}`}
        disabled={isAnimating}
      >
        {/* Fondo del toggle */}
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{
            backgroundColor: themeMode === 'adt' ? '#3b82f6' : '#10b981'
          }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Indicador deslizante */}
        <motion.div
          className="absolute top-1 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center z-10"
          animate={{ 
            x: themeMode === 'adt' ? 2 : 42,
          }}
          transition={{ 
            type: "spring", 
            stiffness: 500, 
            damping: 30 
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={themeMode}
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {themeMode === 'adt' ? (
                <Zap className="w-4 h-4 text-blue-600" />
              ) : (
                <Wifi className="w-4 h-4 text-green-600" />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.button>
    </motion.div>
  );
};

export default ThemeToggle;
