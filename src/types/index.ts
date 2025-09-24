// Tipos para los formularios
export interface ADTFormData {
  nombreCompleto: string;
  dni: string;
  fechaNacimiento: string;
  domicilioCompleto: string;
  codigoPostal: string;
  telefonoPrincipal: string;
  telefonoTitular: string;
  correoElectronico: string;
  metodoPago: 'efectivo' | 'tarjeta' | 'transferencia' | 'debito';
  kitContratado: string;
  otros: string;
}

export interface MovistarFormData {
  // Cliente
  nombres: string;
  apellidos: string;
  documento: string;
  fechaNacimiento: string;
  
  // Dirección
  nombreCalle: string;
  numeroCalle: string;
  entreCalles: string;
  localidad: string;
  provincia: string;
  referencias: string;
  
  // Teléfonos
  telefono1: string;
  telefono2: string;
  totalizacion: string;
  
  // Email
  email: string;
  
  // Promoción
  promocion: string;
  
  // Decos
  decos: '0' | '1' | '2' | '3';
  
  // Banco
  digitosBanco: string;
  banco: string;
  titular: string;
  tipoTarjeta: 'TC' | 'TD';
  comentarios: string;
}

// Tipos para el sistema de temas
export type ThemeMode = 'adt' | 'movistar';
export type ColorMode = 'light' | 'dark';

export interface ThemeContextType {
  themeMode: ThemeMode;
  colorMode: ColorMode;
  toggleTheme: () => void;
  toggleColorMode: () => void;
  isAnimating: boolean;
}

// Tipos para validación
export interface ValidationError {
  field: string;
  message: string;
}

// Tipos para opciones de formularios
export interface SelectOption {
  value: string;
  label: string;
}

// Constantes para opciones
export const METODOS_PAGO: SelectOption[] = [
  { value: 'efectivo', label: 'Efectivo' },
  { value: 'tarjeta', label: 'Tarjeta de Crédito' },
  { value: 'transferencia', label: 'Transferencia Bancaria' },
  { value: 'debito', label: 'Débito Automático' },
];

export const PROMOCIONES_MOVISTAR: SelectOption[] = [
  { value: 'basica', label: 'Plan Básico' },
  { value: 'premium', label: 'Plan Premium' },
  { value: 'familiar', label: 'Plan Familiar' },
  { value: 'empresarial', label: 'Plan Empresarial' },
  { value: 'estudiante', label: 'Plan Estudiante' },
];

export const OPCIONES_DECOS: SelectOption[] = [
  { value: '0', label: '0 Decos' },
  { value: '1', label: '1 Deco' },
  { value: '2', label: '2 Decos' },
  { value: '3', label: '3 Decos' },
];

export const PROVINCIAS_ARGENTINA: SelectOption[] = [
  { value: 'buenos_aires', label: 'Buenos Aires' },
  { value: 'catamarca', label: 'Catamarca' },
  { value: 'chaco', label: 'Chaco' },
  { value: 'chubut', label: 'Chubut' },
  { value: 'cordoba', label: 'Córdoba' },
  { value: 'corrientes', label: 'Corrientes' },
  { value: 'entre_rios', label: 'Entre Ríos' },
  { value: 'formosa', label: 'Formosa' },
  { value: 'jujuy', label: 'Jujuy' },
  { value: 'la_pampa', label: 'La Pampa' },
  { value: 'la_rioja', label: 'La Rioja' },
  { value: 'mendoza', label: 'Mendoza' },
  { value: 'misiones', label: 'Misiones' },
  { value: 'neuquen', label: 'Neuquén' },
  { value: 'rio_negro', label: 'Río Negro' },
  { value: 'salta', label: 'Salta' },
  { value: 'san_juan', label: 'San Juan' },
  { value: 'san_luis', label: 'San Luis' },
  { value: 'santa_cruz', label: 'Santa Cruz' },
  { value: 'santa_fe', label: 'Santa Fe' },
  { value: 'santiago_del_estero', label: 'Santiago del Estero' },
  { value: 'tierra_del_fuego', label: 'Tierra del Fuego' },
  { value: 'tucuman', label: 'Tucumán' },
];

export const BANCOS_ARGENTINA: SelectOption[] = [
  { value: 'banco_nacion', label: 'Banco de la Nación Argentina' },
  { value: 'banco_provincia', label: 'Banco de la Provincia de Buenos Aires' },
  { value: 'banco_ciudad', label: 'Banco Ciudad' },
  { value: 'banco_santander', label: 'Banco Santander' },
  { value: 'banco_galicia', label: 'Banco Galicia' },
  { value: 'banco_frances', label: 'Banco Francés' },
  { value: 'banco_macro', label: 'Banco Macro' },
  { value: 'banco_supervielle', label: 'Banco Supervielle' },
  { value: 'banco_patagonia', label: 'Banco Patagonia' },
  { value: 'banco_hipotecario', label: 'Banco Hipotecario' },
  { value: 'hsbc', label: 'HSBC' },
  { value: 'icbc', label: 'ICBC' },
  { value: 'otro', label: 'Otro' },
];
