import { useState, useCallback, useRef } from 'react';

export const useFormSection = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const handleSectionFocus = useCallback((sectionId: string) => {
    // Limpiar timeout pendiente si existe
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveSection(sectionId);
  }, []);

  const handleSectionBlur = useCallback(() => {
    // Usar timeout para evitar que se desactive inmediatamente al cambiar entre campos de la misma sección
    timeoutRef.current = setTimeout(() => {
      setActiveSection(null);
    }, 150);
  }, []);

  const isSectionActive = useCallback((sectionId: string) => {
    return activeSection === sectionId;
  }, [activeSection]);

  return {
    activeSection,
    handleSectionFocus,
    handleSectionBlur,
    isSectionActive,
  };
};
