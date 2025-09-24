import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Download, Save, User, MapPin, Phone, CreditCard } from 'lucide-react';
import { useFormSection } from '../hooks/useFormSection';
import SectionIcon from '../components/SectionIcon';
import { useTheme } from '../hooks/useTheme';

import { Input, Select, Textarea } from '../components/FormField';
import Button from '../components/Button';
import { adtFormSchema, type ADTFormData } from '../utils/validation';
import { generateADTPDF } from '../services/pdfGenerator';
import { METODOS_PAGO } from '../types';
// import { useTheme } from '../hooks/useTheme';

const ADTForm: React.FC = () => {
  const { isSectionActive, handleSectionFocus, handleSectionBlur } = useFormSection();
  const { themeMode } = useTheme();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmittedData, setLastSubmittedData] = useState<ADTFormData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty },
    reset,
  } = useForm({
    resolver: zodResolver(adtFormSchema),
    mode: 'onChange',
  });

  // Observar los datos del formulario para detectar cambios
  // const watchedData = watch();

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    
    try {
      // Simular delay de procesamiento
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generar PDF
      generateADTPDF(data);
      
      // Guardar datos para poder regenerar el PDF
      setLastSubmittedData(data);
      
      // Mostrar mensaje de éxito (opcional: podrías agregar un toast)
      console.log('Formulario ADT enviado exitosamente:', data);
      
    } catch (error) {
      console.error('Error al procesar el formulario:', error);
      alert('Error al generar el PDF. Por favor, inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadPDF = () => {
    if (lastSubmittedData) {
      generateADTPDF(lastSubmittedData);
    }
  };

  const handleReset = () => {
    reset();
    setLastSubmittedData(null);
  };

  return (
    <motion.div
      className="max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header del formulario */}
      <motion.div
        className="bg-theme-surface form-background-adt rounded-xl p-6 mb-8 shadow-soft"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center space-x-4">
          <motion.img
            src="/ADT.svg"
            alt="ADT Logo"
            className="w-16 h-12 object-contain"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-theme-text">
              Formulario de Cliente ADT
            </h1>
          </div>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 form-background-adt rounded-xl p-8 shadow-soft">
        {/* Información Personal */}
        <motion.section
          className="bg-theme-surface rounded-xl p-6 shadow-soft"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <SectionIcon 
              icon={User} 
              isActive={isSectionActive('personal')} 
              themeMode={themeMode}
            />
            <h2 className="text-xl font-semibold text-theme-text">
              Información Personal
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Nombre Completo"
              placeholder="Ingrese el nombre completo"
              required
              {...register('nombreCompleto')}
              error={errors.nombreCompleto?.message as string as string}
              onFocus={() => handleSectionFocus('personal')}
              onBlur={handleSectionBlur}
            />

            <Input
              label="DNI"
              placeholder="12345678"
              type="text"
              required
              {...register('dni')}
              error={errors.dni?.message as string}
              onFocus={() => handleSectionFocus('personal')}
              onBlur={handleSectionBlur}
            />

            <Input
              label="Fecha de Nacimiento"
              type="date"
              required
              {...register('fechaNacimiento')}
              error={errors.fechaNacimiento?.message as string}
              onFocus={() => handleSectionFocus('personal')}
              onBlur={handleSectionBlur}
            />
          </div>
        </motion.section>

        {/* Información de Contacto */}
        <motion.section
          className="bg-theme-surface rounded-xl p-6 shadow-soft"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <SectionIcon 
              icon={MapPin} 
              isActive={isSectionActive('contacto')} 
              themeMode={themeMode}
            />
            <h2 className="text-xl font-semibold text-theme-text">
              Información de Contacto
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Input
                label="Domicilio Completo"
                placeholder="Calle, número, barrio, ciudad"
                required
                {...register('domicilioCompleto')}
                error={errors.domicilioCompleto?.message as string}
                onFocus={() => handleSectionFocus('contacto')}
                onBlur={handleSectionBlur}
              />
            </div>

            <Input
              label="Código Postal"
              placeholder="1234"
              type="text"
              required
              {...register('codigoPostal')}
              error={errors.codigoPostal?.message as string}
              onFocus={() => handleSectionFocus('contacto')}
              onBlur={handleSectionBlur}
            />

            <Input
              label="Correo Electrónico"
              type="email"
              placeholder="correo@ejemplo.com"
              required
              {...register('correoElectronico')}
              error={errors.correoElectronico?.message as string}
              onFocus={() => handleSectionFocus('contacto')}
              onBlur={handleSectionBlur}
            />
          </div>
        </motion.section>

        {/* Información Telefónica */}
        <motion.section
          className="bg-theme-surface rounded-xl p-6 shadow-soft"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <SectionIcon 
              icon={Phone} 
              isActive={isSectionActive('telefono')} 
              themeMode={themeMode}
            />
            <h2 className="text-xl font-semibold text-theme-text">
              Información Telefónica
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Teléfono Principal"
              placeholder="11-1234-5678"
              type="tel"
              required
              {...register('telefonoPrincipal')}
              error={errors.telefonoPrincipal?.message as string}
              onFocus={() => handleSectionFocus('telefono')}
              onBlur={handleSectionBlur}
            />

            <Input
              label="Titular del Teléfono"
              placeholder="Nombre del titular"
              required
              {...register('telefonoTitular')}
              error={errors.telefonoTitular?.message as string}
              onFocus={() => handleSectionFocus('telefono')}
              onBlur={handleSectionBlur}
            />
          </div>
        </motion.section>

        {/* Información del Servicio */}
        <motion.section
          className="bg-theme-surface rounded-xl p-6 shadow-soft"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <SectionIcon 
              icon={CreditCard} 
              isActive={isSectionActive('servicio')} 
              themeMode={themeMode}
            />
            <h2 className="text-xl font-semibold text-theme-text">
              Información del Servicio
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Método de Pago"
              options={METODOS_PAGO}
              placeholder="Seleccione un método de pago"
              required
              {...register('metodoPago')}
              error={errors.metodoPago?.message as string}
              onFocus={() => handleSectionFocus('servicio')}
              onBlur={handleSectionBlur}
            />

            <Input
              label="Kit Contratado"
              placeholder="Descripción del kit"
              required
              {...register('kitContratado')}
              error={errors.kitContratado?.message as string}
              onFocus={() => handleSectionFocus('servicio')}
              onBlur={handleSectionBlur}
            />

            <div className="md:col-span-2">
              <Textarea
                label="Otros / Observaciones"
                placeholder="Información adicional (opcional)"
                rows={4}
                {...register('otros')}
                error={errors.otros?.message as string}
                onFocus={() => handleSectionFocus('servicio')}
                onBlur={handleSectionBlur}
              />
            </div>
          </div>
        </motion.section>

        {/* Botones de acción */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-end"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {lastSubmittedData && (
            <Button
              type="button"
              variant="outline"
              icon={<Download className="w-4 h-4" />}
              onClick={handleDownloadPDF}
            >
              Descargar PDF
            </Button>
          )}

          <Button
            type="button"
            variant="ghost"
            onClick={handleReset}
            disabled={!isDirty}
          >
            Limpiar Formulario
          </Button>

          <Button
            type="submit"
            loading={isSubmitting}
            disabled={!isValid || isSubmitting}
            icon={<Save className="w-4 h-4" />}
            className="min-w-[160px]"
          >
            {isSubmitting ? 'Generando PDF...' : 'Guardar y Generar PDF'}
          </Button>
        </motion.div>
      </form>

      {/* Indicador de estado del formulario */}
      <motion.div
        className="mt-6 text-center text-sm text-theme-text-secondary"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        {isDirty ? (
          <span className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
            <span>Formulario modificado</span>
          </span>
        ) : (
          <span className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span>Formulario listo</span>
          </span>
        )}
      </motion.div>
    </motion.div>
  );
};

export default ADTForm;
