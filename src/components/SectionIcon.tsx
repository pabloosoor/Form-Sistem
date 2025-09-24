import React from 'react';
import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';

interface SectionIconProps {
  icon: LucideIcon;
  isActive: boolean;
  themeMode: 'adt' | 'movistar';
}

const SectionIcon: React.FC<SectionIconProps> = ({ icon: Icon, isActive, themeMode }) => {
  return (
    <motion.div 
      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
        isActive 
          ? themeMode === 'adt'
            ? 'bg-blue-500 shadow-lg' 
            : 'bg-green-500 shadow-lg'
          : 'bg-primary/10'
      }`}
      animate={{
        scale: isActive ? 1.1 : 1,
      }}
      transition={{ duration: 0.2 }}
    >
      <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-primary'}`} />
    </motion.div>
  );
};

export default SectionIcon;
