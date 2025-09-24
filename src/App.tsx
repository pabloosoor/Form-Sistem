import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider, useTheme } from './hooks/useTheme';
import Layout from './components/Layout';
import ADTForm from './views/ADTForm';
import MovistarForm from './views/MovistarForm';

// Componente interno que usa el contexto de tema
const AppContent: React.FC = () => {
  const { themeMode } = useTheme();

  // Variantes de animación para las transiciones entre formularios
  const pageVariants = {
    initial: { opacity: 0, x: -20, scale: 0.98 },
    animate: { 
      opacity: 1, 
      x: 0, 
      scale: 1
    },
    exit: { 
      opacity: 0, 
      x: 20, 
      scale: 0.98
    }
  };

  const pageTransition = {
    duration: 0.4,
    ease: [0.4, 0, 0.2, 1] as const
  };

  return (
    <Layout>
      {/* Contenido principal con animaciones */}
      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={themeMode}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            {themeMode === 'adt' ? <ADTForm /> : <MovistarForm />}
          </motion.div>
        </AnimatePresence>
      </div>
    </Layout>
  );
};

// Componente principal con el proveedor de tema
const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
