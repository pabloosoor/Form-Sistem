import { z } from 'zod';

// Esquemas de validación con Zod

// Validaciones comunes
const emailSchema = z
  .string()
  .min(1, 'El correo electrónico es requerido')
  .email('Ingrese un correo electrónico válido');

const phoneSchema = z
  .string()
  .min(1, 'El teléfono es requerido')
  .regex(/^[\d\s\-\+\(\)]{8,15}$/, 'Formato de teléfono inválido');

const dniSchema = z
  .string()
  .min(1, 'El DNI es requerido')
  .regex(/^\d{7,8}$/, 'El DNI debe tener 7 u 8 dígitos');

const dateSchema = z
  .string()
  .min(1, 'La fecha es requerida')
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato de fecha inválido (YYYY-MM-DD)');

// Esquema de validación para formulario ADT
export const adtFormSchema = z.object({
  nombreCompleto: z
    .string()
    .min(1, 'El nombre completo es requerido')
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  
  dni: dniSchema,
  
  fechaNacimiento: dateSchema.refine((date) => {
    const birthDate = new Date(date);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    return age >= 18 && age <= 100;
  }, 'Debe ser mayor de 18 años'),
  
  domicilioCompleto: z
    .string()
    .min(1, 'El domicilio es requerido')
    .min(5, 'El domicilio debe ser más específico')
    .max(200, 'El domicilio no puede exceder 200 caracteres'),
  
  codigoPostal: z
    .string()
    .min(1, 'El código postal es requerido')
    .regex(/^\d{4}$/, 'El código postal debe tener 4 dígitos'),
  
  telefonoPrincipal: phoneSchema,
  
  telefonoTitular: z
    .string()
    .min(1, 'El titular del teléfono es requerido')
    .min(2, 'El titular debe tener al menos 2 caracteres')
    .max(100, 'El titular no puede exceder 100 caracteres'),
  
  correoElectronico: emailSchema,
  
  metodoPago: z.enum(['efectivo', 'tarjeta', 'transferencia', 'debito'], {
    message: 'Seleccione un método de pago válido'
  }),
  
  kitContratado: z
    .string()
    .min(1, 'Debe especificar el kit contratado')
    .max(100, 'La descripción del kit no puede exceder 100 caracteres'),
  
  otros: z
    .string()
    .max(500, 'Los comentarios no pueden exceder 500 caracteres')
    .default(''),
});

// Esquema de validación para formulario Movistar
export const movistarFormSchema = z.object({
  // Cliente
  nombres: z
    .string()
    .min(1, 'Los nombres son requeridos')
    .min(2, 'Los nombres deben tener al menos 2 caracteres')
    .max(50, 'Los nombres no pueden exceder 50 caracteres'),
  
  apellidos: z
    .string()
    .min(1, 'Los apellidos son requeridos')
    .min(2, 'Los apellidos deben tener al menos 2 caracteres')
    .max(50, 'Los apellidos no pueden exceder 50 caracteres'),
  
  documento: dniSchema,
  
  fechaNacimiento: dateSchema.refine((date) => {
    const birthDate = new Date(date);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    return age >= 18 && age <= 100;
  }, 'Debe ser mayor de 18 años'),
  
  // Dirección
  nombreCalle: z
    .string()
    .min(1, 'El nombre de la calle es requerido')
    .min(3, 'El nombre de la calle debe ser más específico')
    .max(100, 'El nombre de la calle no puede exceder 100 caracteres'),
  
  numeroCalle: z
    .string()
    .min(1, 'El número de la calle es requerido')
    .max(10, 'El número no puede exceder 10 caracteres'),
  
  entreCalles: z
    .string()
    .max(200, 'La descripción no puede exceder 200 caracteres')
    .default(''),
  
  localidad: z
    .string()
    .min(1, 'La localidad es requerida')
    .min(2, 'La localidad debe tener al menos 2 caracteres')
    .max(100, 'La localidad no puede exceder 100 caracteres'),
  
  provincia: z
    .string()
    .min(1, 'La provincia es requerida'),
  
  referencias: z
    .string()
    .max(200, 'Las referencias no pueden exceder 200 caracteres')
    .default(''),
  
  // Teléfonos
  telefono1: phoneSchema,
  
  telefono2: z
    .string()
    .regex(/^$|^[\d\s\-\+\(\)]{8,15}$/, 'Formato de teléfono inválido')
    .default(''),
  
  totalizacion: z
    .string()
    .max(100, 'La totalización no puede exceder 100 caracteres')
    .default(''),
  
  // Email
  email: emailSchema,
  
  // Promoción
  promocion: z
    .string()
    .min(1, 'Debe seleccionar una promoción'),
  
  // Decos
  decos: z.enum(['0', '1', '2', '3'], {
    message: 'Seleccione una cantidad válida de decos'
  }),
  
  // Banco
  digitosBanco: z
    .string()
    .min(1, 'Los dígitos del banco son requeridos')
    .regex(/^\d{4,6}$/, 'Debe contener entre 4 y 6 dígitos'),
  
  banco: z
    .string()
    .min(1, 'Debe seleccionar un banco'),
  
  titular: z
    .string()
    .min(1, 'El titular es requerido')
    .min(2, 'El titular debe tener al menos 2 caracteres')
    .max(100, 'El titular no puede exceder 100 caracteres'),
  
  tipoTarjeta: z.enum(['TC', 'TD'], {
    message: 'Seleccione TC (Tarjeta de Crédito) o TD (Tarjeta de Débito)'
  }),
  
  comentarios: z
    .string()
    .max(500, 'Los comentarios no pueden exceder 500 caracteres')
    .default(''),
});

// Tipos inferidos de los esquemas
export type ADTFormData = z.infer<typeof adtFormSchema>;
export type MovistarFormData = z.infer<typeof movistarFormSchema>;

// Función helper para formatear errores de validación
export const formatValidationErrors = (errors: z.ZodError) => {
  return errors.issues.reduce((acc: Record<string, string>, error) => {
    acc[error.path[0] as string] = error.message;
    return acc;
  }, {} as Record<string, string>);
};

// Función para validar email
export const isValidEmail = (email: string): boolean => {
  return emailSchema.safeParse(email).success;
};

// Función para validar teléfono
export const isValidPhone = (phone: string): boolean => {
  return phoneSchema.safeParse(phone).success;
};

// Función para validar DNI
export const isValidDNI = (dni: string): boolean => {
  return dniSchema.safeParse(dni).success;
};

// Función para formatear teléfono
export const formatPhone = (phone: string): string => {
  // Remover todos los caracteres no numéricos
  const cleaned = phone.replace(/\D/g, '');
  
  // Formatear según la longitud
  if (cleaned.length === 10) {
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
  } else if (cleaned.length === 8) {
    return cleaned.replace(/(\d{4})(\d{4})/, '$1-$2');
  }
  
  return phone;
};

// Función para formatear DNI
export const formatDNI = (dni: string): string => {
  const cleaned = dni.replace(/\D/g, '');
  
  if (cleaned.length === 8) {
    return cleaned.replace(/(\d{2})(\d{3})(\d{3})/, '$1.$2.$3');
  } else if (cleaned.length === 7) {
    return cleaned.replace(/(\d{1})(\d{3})(\d{3})/, '$1.$2.$3');
  }
  
  return dni;
};
