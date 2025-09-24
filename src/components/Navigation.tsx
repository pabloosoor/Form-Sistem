import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Wifi, Menu, X } from 'lucide-react';
// import { useTheme } from '../hooks/useTheme';

interface NavigationProps {
  activeForm: 'adt' | 'movistar';
  onFormChange: (form: 'adt' | 'movistar') => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeForm, onFormChange }) => {
  // const { themeMode } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleFormChange = (form: 'adt' | 'movistar') => {
    onFormChange(form);
    setIsMobileMenuOpen(false); // Cerrar menú móvil después de seleccionar
  };

  const navItems = [
    {
      id: 'adt',
      label: 'Formulario ADT',
      icon: Zap,
      description: 'Sistema de seguridad ADT',
      color: 'blue',
    },
    {
      id: 'movistar',
      label: 'Formulario Movistar',
      icon: Wifi,
      description: 'Servicios de telecomunicaciones',
      color: 'green',
    },
  ] as const;

  return (
    <>
      {/* Navegación Desktop */}
      <nav className="hidden md:block bg-theme-surface/80 backdrop-blur-sm border-b border-theme border-opacity-20 sticky top-20 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-4">
            <div className="flex space-x-2 bg-theme-bg rounded-lg p-1 shadow-inner">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeForm === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => handleFormChange(item.id as 'adt' | 'movistar')}
                    className={`
                      relative flex items-center space-x-3 px-6 py-3 rounded-md text-sm font-medium
                      transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary
                      ${isActive 
                        ? 'text-white shadow-md' 
                        : 'text-theme-text hover:text-theme-text hover:bg-theme-surface'
                      }
                    `}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Fondo animado para el botón activo */}
                    {isActive && (
                      <motion.div
                        className={`absolute inset-0 rounded-md ${
                          item.color === 'blue' 
                            ? 'bg-gradient-to-r from-blue-500 to-blue-600' 
                            : 'bg-gradient-to-r from-green-500 to-green-600'
                        }`}
                        layoutId="activeNavBackground"
                        transition={{ type: "spring", stiffness: 700, damping: 30 }}
                      />
                    )}
                    
                    {/* Contenido del botón */}
                    <span className="relative flex items-center space-x-3">
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Navegación Mobile */}
      <div className="md:hidden sticky top-20 z-40">
        {/* Botón del menú móvil */}
        <div className="bg-theme-surface/80 backdrop-blur-sm border-b border-theme border-opacity-20 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                activeForm === 'adt' 
                  ? 'bg-gradient-to-br from-blue-500 to-blue-600' 
                  : 'bg-gradient-to-br from-green-500 to-green-600'
              }`}>
                {activeForm === 'adt' ? (
                  <Zap className="w-5 h-5 text-white" />
                ) : (
                  <Wifi className="w-5 h-5 text-white" />
                )}
              </div>
              <div>
                <h2 className="font-semibold text-theme-text">
                  {activeForm === 'adt' ? 'ADT Security' : 'Movistar'}
                </h2>
                <p className="text-xs text-theme-text-secondary">
                  {activeForm === 'adt' ? 'Sistema de seguridad' : 'Telecomunicaciones'}
                </p>
              </div>
            </div>

            <motion.button
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg text-theme-text hover:bg-theme-surface focus:outline-none focus:ring-2 focus:ring-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Abrir menú de navegación"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={isMobileMenuOpen ? 'close' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Menú desplegable móvil */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              {/* Overlay */}
              <motion.div
                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setIsMobileMenuOpen(false)}
              />

              {/* Menú */}
              <motion.div
                className="absolute top-full left-0 right-0 bg-theme-surface shadow-lg border-b border-theme border-opacity-20 z-50"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="p-4 space-y-2">
                  {navItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = activeForm === item.id;
                    
                    return (
                      <motion.button
                        key={item.id}
                        onClick={() => handleFormChange(item.id as 'adt' | 'movistar')}
                        className={`
                          w-full flex items-center space-x-4 p-4 rounded-lg text-left
                          transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary
                          ${isActive 
                            ? 'bg-primary text-white shadow-md' 
                            : 'text-theme-text hover:bg-theme-bg'
                          }
                        `}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          isActive 
                            ? 'bg-white/20' 
                            : item.color === 'blue' 
                              ? 'bg-blue-100 text-blue-600' 
                              : 'bg-green-100 text-green-600'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium">{item.label}</h3>
                          <p className={`text-sm ${
                            isActive ? 'text-white/80' : 'text-theme-text-secondary'
                          }`}>
                            {item.description}
                          </p>
                        </div>
                        {isActive && (
                          <motion.div
                            className="w-2 h-2 bg-white rounded-full"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2 }}
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Navigation;
