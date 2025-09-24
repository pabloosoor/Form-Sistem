import React, { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  className = '',
  disabled,
  children,
  ...props
}) => {
  // Estilos base
  const baseStyles = `
    inline-flex items-center justify-center font-medium rounded-lg
    transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden
  `;

  // Estilos por variante usando useTheme para colores dinámicos
  const { themeMode } = useTheme();
  
  const variantStyles = {
    primary: `
      ${themeMode === 'adt' 
        ? 'bg-adt-blue-500 hover:bg-adt-blue-600' 
        : 'bg-movistar-green-500 hover:bg-movistar-green-600'
      } text-white shadow-md hover:shadow-lg
      focus:ring-2 focus:ring-offset-2 active:transform active:scale-95
    `,
    secondary: `
      bg-gray-600 hover:bg-gray-700 text-white shadow-md hover:shadow-lg
      focus:ring-2 focus:ring-gray-500/50 focus:ring-offset-2 active:transform active:scale-95
    `,
    outline: `
      ${themeMode === 'adt' 
        ? 'border-2 border-adt-blue-500 text-adt-blue-500 hover:bg-adt-blue-500' 
        : 'border-2 border-movistar-green-500 text-movistar-green-500 hover:bg-movistar-green-500'
      } bg-transparent hover:text-white focus:ring-2 focus:ring-offset-2
      active:transform active:scale-95
    `,
    ghost: `
      text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 
      focus:ring-2 focus:ring-gray-500/30 focus:ring-offset-2 active:transform active:scale-95
    `,
    danger: `
      bg-red-500 text-white shadow-md hover:shadow-lg hover:bg-red-600
      focus:ring-2 focus:ring-red-500/50 focus:ring-offset-2 active:transform active:scale-95
    `,
  };

  // Estilos por tamaño
  const sizeStyles = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-3 text-base',
    lg: 'px-6 py-4 text-lg',
  };

  // Combinar todas las clases
  const buttonClasses = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `;

  // Renderizar el icono
  const renderIcon = (position: 'left' | 'right') => {
    if (loading && position === 'left') {
      return (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="mr-2"
        >
          <Loader2 className="w-4 h-4" />
        </motion.div>
      );
    }

    if (icon && iconPosition === position) {
      return (
        <span className={`${position === 'left' ? 'mr-2' : 'ml-2'}`}>
          {icon}
        </span>
      );
    }

    return null;
  };

  return (
    <motion.button
      className={buttonClasses}
      disabled={disabled || loading}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      type={props.type}
      onClick={props.onClick}
    >
      {/* Efecto de ripple */}
      <motion.div
        className="absolute inset-0 rounded-lg"
        initial={false}
        whileTap={{
          background: [
            "radial-gradient(circle, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 50%)",
            "radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%)",
            "radial-gradient(circle, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 100%)"
          ]
        }}
        transition={{ duration: 0.4 }}
      />

      {/* Contenido del botón */}
      <span className="relative flex items-center">
        {renderIcon('left')}
        {children}
        {renderIcon('right')}
      </span>
    </motion.button>
  );
};

export default Button;
