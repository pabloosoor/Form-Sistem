import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Download, Save, User, MapPin, Phone, CreditCard, Building } from 'lucide-react';

import { Input, Select, Textarea } from '../components/FormField';
import { useFormSection } from '../hooks/useFormSection';
import SectionIcon from '../components/SectionIcon';
import { useTheme } from '../hooks/useTheme';
import Button from '../components/Button';
import { movistarFormSchema, type MovistarFormData } from '../utils/validation';
import { generateMovistarPDF } from '../services/pdfGenerator';
import { PROMOCIONES_MOVISTAR, OPCIONES_DECOS, PROVINCIAS_ARGENTINA, BANCOS_ARGENTINA } from '../types';

const MovistarForm: React.FC = () => {
  const { isSectionActive, handleSectionFocus, handleSectionBlur } = useFormSection();
  const { themeMode } = useTheme();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmittedData, setLastSubmittedData] = useState<MovistarFormData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty },
    reset,
  } = useForm({
    resolver: zodResolver(movistarFormSchema),
    mode: 'onChange',
  });

  // const watchedData = watch();

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    
    try {
      // Simular delay de procesamiento
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generar PDF
      generateMovistarPDF(data);
      
      // Guardar datos para poder regenerar el PDF
      setLastSubmittedData(data);
      
      console.log('Formulario Movistar enviado exitosamente:', data);
      
    } catch (error) {
      console.error('Error al procesar el formulario:', error);
      alert('Error al generar el PDF. Por favor, inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadPDF = () => {
    if (lastSubmittedData) {
      generateMovistarPDF(lastSubmittedData);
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
        className="bg-theme-surface form-background-movistar rounded-xl p-6 mb-8 shadow-soft"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center space-x-4">
          <motion.img
            src="/MOVISTAR.svg"
            alt="Movistar Logo"
            className="w-16 h-12 object-contain"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-theme-text">
              Formulario de Cliente Movistar
            </h1>
          </div>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 form-background-movistar rounded-xl p-8 shadow-soft">
        {/* Información del Cliente */}
        <motion.section
          className="bg-theme-surface rounded-xl p-6 shadow-soft"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <SectionIcon 
              icon={User} 
              isActive={isSectionActive('cliente')} 
              themeMode={themeMode}
            />
            <h2 className="text-xl font-semibold text-theme-text">
              Información del Cliente
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Nombres"
              placeholder="Nombres del cliente"
              required
              {...register('nombres')}
              error={errors.nombres?.message as string}
              onFocus={() => handleSectionFocus('cliente')}
              onBlur={handleSectionBlur}
            />

            <Input
              label="Apellidos"
              placeholder="Apellidos del cliente"
              required
              {...register('apellidos')}
              error={errors.apellidos?.message as string}
              onFocus={() => handleSectionFocus('cliente')}
              onBlur={handleSectionBlur}
            />

            <Input
              label="Documento"
              placeholder="12345678"
              type="text"
              required
              {...register('documento')}
              error={errors.documento?.message as string}
              onFocus={() => handleSectionFocus('cliente')}
              onBlur={handleSectionBlur}
            />

            <Input
              label="Fecha de Nacimiento"
              type="date"
              required
              {...register('fechaNacimiento')}
              error={errors.fechaNacimiento?.message as string}
              onFocus={() => handleSectionFocus('cliente')}
              onBlur={handleSectionBlur}
            />
          </div>
        </motion.section>

        {/* Dirección */}
        <motion.section
          className="bg-theme-surface rounded-xl p-6 shadow-soft"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <SectionIcon 
              icon={MapPin} 
              isActive={isSectionActive('direccion')} 
              themeMode={themeMode}
            />
            <h2 className="text-xl font-semibold text-theme-text">
              Dirección
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Nombre de la Calle"
              placeholder="Av. Corrientes"
              required
              {...register('nombreCalle')}
              error={errors.nombreCalle?.message as string}
              onFocus={() => handleSectionFocus('direccion')}
              onBlur={handleSectionBlur}
            />

            <Input
              label="Número"
              placeholder="1234"
              required
              {...register('numeroCalle')}
              error={errors.numeroCalle?.message as string}
              onFocus={() => handleSectionFocus('direccion')}
              onBlur={handleSectionBlur}
            />

            <div className="md:col-span-2">
              <Input
                label="Entre Calles"
                placeholder="Entre calle A y calle B (opcional)"
                {...register('entreCalles')}
                error={errors.entreCalles?.message as string}
                onFocus={() => handleSectionFocus('direccion')}
                onBlur={handleSectionBlur}
              />
            </div>

            <Input
              label="Localidad"
              placeholder="Ciudad Autónoma de Buenos Aires"
              required
              {...register('localidad')}
              error={errors.localidad?.message as string}
              onFocus={() => handleSectionFocus('direccion')}
              onBlur={handleSectionBlur}
            />

            <Select
              label="Provincia"
              options={PROVINCIAS_ARGENTINA}
              placeholder="Seleccione una provincia"
              required
              {...register('provincia')}
              error={errors.provincia?.message as string}
              onFocus={() => handleSectionFocus('direccion')}
              onBlur={handleSectionBlur}
            />

            <div className="md:col-span-2">
              <Textarea
                label="Referencias"
                placeholder="Referencias adicionales de la dirección (opcional)"
                rows={3}
                {...register('referencias')}
                error={errors.referencias?.message as string}
                onFocus={() => handleSectionFocus('direccion')}
                onBlur={handleSectionBlur}
              />
            </div>
          </div>
        </motion.section>

        {/* Teléfonos */}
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
              Teléfonos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Teléfono 1"
              placeholder="11-1234-5678"
              type="tel"
              required
              {...register('telefono1')}
              error={errors.telefono1?.message as string}
              onFocus={() => handleSectionFocus('telefono')}
              onBlur={handleSectionBlur}
            />

            <Input
              label="Teléfono 2"
              placeholder="11-8765-4321 (opcional)"
              type="tel"
              {...register('telefono2')}
              error={errors.telefono2?.message as string}
              onFocus={() => handleSectionFocus('telefono')}
              onBlur={handleSectionBlur}
            />

            <div className="md:col-span-2">
              <Input
                label="Totalización"
                placeholder="Información de totalización (opcional)"
                {...register('totalizacion')}
                error={errors.totalizacion?.message as string}
                onFocus={() => handleSectionFocus('telefono')}
                onBlur={handleSectionBlur}
              />
            </div>
          </div>
        </motion.section>

        {/* Email */}
        <motion.section
          className="bg-theme-surface rounded-xl p-6 shadow-soft"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <SectionIcon 
              icon={CreditCard} 
              isActive={isSectionActive('contacto')} 
              themeMode={themeMode}
            />
            <h2 className="text-xl font-semibold text-theme-text">
              Contacto y Servicio
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Input
                label="Email"
                type="email"
                placeholder="correo@ejemplo.com"
                required
                {...register('email')}
                error={errors.email?.message as string}
                onFocus={() => handleSectionFocus('contacto')}
                onBlur={handleSectionBlur}
              />
            </div>

            <Select
              label="Promoción"
              options={PROMOCIONES_MOVISTAR}
              placeholder="Seleccione una promoción"
              required
              {...register('promocion')}
              error={errors.promocion?.message as string}
              onFocus={() => handleSectionFocus('contacto')}
              onBlur={handleSectionBlur}
            />

            <Select
              label="Cantidad de Decos"
              options={OPCIONES_DECOS}
              placeholder="Seleccione cantidad"
              required
              {...register('decos')}
              error={errors.decos?.message as string}
              onFocus={() => handleSectionFocus('contacto')}
              onBlur={handleSectionBlur}
            />
          </div>
        </motion.section>

        {/* Información Bancaria */}
        <motion.section
          className="bg-theme-surface rounded-xl p-6 shadow-soft"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <SectionIcon 
              icon={Building} 
              isActive={isSectionActive('bancaria')} 
              themeMode={themeMode}
            />
            <h2 className="text-xl font-semibold text-theme-text">
              Información Bancaria
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Dígitos del Banco"
              placeholder="1234"
              type="text"
              required
              {...register('digitosBanco')}
              error={errors.digitosBanco?.message as string}
              onFocus={() => handleSectionFocus('bancaria')}
              onBlur={handleSectionBlur}
            />

            <Select
              label="Banco"
              options={BANCOS_ARGENTINA}
              placeholder="Seleccione un banco"
              required
              {...register('banco')}
              error={errors.banco?.message as string}
              onFocus={() => handleSectionFocus('bancaria')}
              onBlur={handleSectionBlur}
            />

            <Input
              label="Titular de la Cuenta"
              placeholder="Nombre del titular"
              required
              {...register('titular')}
              error={errors.titular?.message as string}
              onFocus={() => handleSectionFocus('bancaria')}
              onBlur={handleSectionBlur}
            />

            <Select
              label="Tipo de Tarjeta"
              options={[
                { value: 'TC', label: 'Tarjeta de Crédito (TC)' },
                { value: 'TD', label: 'Tarjeta de Débito (TD)' },
              ]}
              placeholder="Seleccione el tipo"
              required
              {...register('tipoTarjeta')}
              error={errors.tipoTarjeta?.message as string}
              onFocus={() => handleSectionFocus('bancaria')}
              onBlur={handleSectionBlur}
            />

            <div className="md:col-span-2">
              <Textarea
                label="Comentarios"
                placeholder="Comentarios adicionales sobre la información bancaria (opcional)"
                rows={4}
                {...register('comentarios')}
                error={errors.comentarios?.message as string}
                onFocus={() => handleSectionFocus('bancaria')}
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
          transition={{ delay: 0.7 }}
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
        transition={{ delay: 0.8 }}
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

export default MovistarForm;
