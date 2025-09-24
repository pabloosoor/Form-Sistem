import jsPDF from 'jspdf';
import type { ADTFormData, MovistarFormData } from '../types';
import { formatPhone, formatDNI } from '../utils/validation';

// Configuración base para el PDF
const PDF_CONFIG = {
  format: 'a4' as const,
  orientation: 'portrait' as const,
  unit: 'mm' as const,
  margins: {
    top: 20,
    left: 20,
    right: 20,
    bottom: 20,
  },
  colors: {
    adt: {
      primary: [0, 102, 204],
      secondary: [0, 68, 153],
      accent: [255, 107, 53],
    },
    movistar: {
      primary: [0, 166, 81],
      secondary: [0, 133, 66],
      accent: [0, 102, 204],
    },
  },
};

// Función helper para agregar texto con salto de línea automático
const addWrappedText = (
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number = 6
): number => {
  const lines = doc.splitTextToSize(text, maxWidth);
  doc.text(lines, x, y);
  return y + (lines.length * lineHeight);
};

// Función helper para agregar header del PDF limpio
const addPDFHeader = (
  doc: jsPDF,
  title: string,
  company: 'adt' | 'movistar',
  date: string
) => {
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Fondo limpio con gris muy claro
  doc.setFillColor(248, 250, 252);
  doc.rect(0, 0, pageWidth, 35, 'F');
  
  // Título principal
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(title, PDF_CONFIG.margins.left, 18);
  
  // Subtítulo de empresa
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  const companyName = company === 'adt' ? 'ADT Security Services' : 'Movistar Argentina';
  doc.text(companyName, PDF_CONFIG.margins.left, 28);
  
  // Fecha (alineada a la derecha)
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  const dateText = `Generado: ${date}`;
  const dateWidth = doc.getTextWidth(dateText);
  doc.text(dateText, pageWidth - PDF_CONFIG.margins.right - dateWidth, 28);
  
  // Línea sutil
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(1);
  doc.line(PDF_CONFIG.margins.left, 38, pageWidth - PDF_CONFIG.margins.right, 38);
  
  return 50; // Retorna la posición Y donde continuar
};

// Función helper para agregar una sección limpia
const addSection = (
  doc: jsPDF,
  title: string,
  y: number
): number => {
  // Fondo muy sutil
  doc.setFillColor(248, 250, 252);
  doc.rect(PDF_CONFIG.margins.left - 3, y - 3, 
           doc.internal.pageSize.getWidth() - (PDF_CONFIG.margins.left + PDF_CONFIG.margins.right) + 6, 
           10, 'F');
  
  // Título de la sección
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(title, PDF_CONFIG.margins.left, y + 2);
  
  return y + 12;
};

// Función helper para agregar un campo limpio
const addField = (
  doc: jsPDF,
  label: string,
  value: string,
  y: number,
  isMultiline: boolean = false
): number => {
  const maxWidth = doc.internal.pageSize.getWidth() - (PDF_CONFIG.margins.left + PDF_CONFIG.margins.right);
  
  // Label
  doc.setTextColor(75, 85, 99);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text(`${label}:`, PDF_CONFIG.margins.left, y);
  
  // Value
  doc.setTextColor(17, 24, 39);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  
  if (isMultiline && value.length > 50) {
    return addWrappedText(doc, value, PDF_CONFIG.margins.left + 45, y, maxWidth - 45, 5);
  } else {
    doc.text(value || '-', PDF_CONFIG.margins.left + 45, y);
    return y + 6;
  }
};

// Generar PDF para formulario ADT
export const generateADTPDF = (data: ADTFormData): void => {
  const doc = new jsPDF(PDF_CONFIG.orientation, PDF_CONFIG.unit, PDF_CONFIG.format);
  const currentDate = new Date().toLocaleDateString('es-AR');
  
  let yPosition = addPDFHeader(doc, 'Formulario de Cliente ADT', 'adt', currentDate);
  
  // Información personal
  yPosition = addSection(doc, 'INFORMACIÓN PERSONAL', yPosition);
  yPosition = addField(doc, 'Nombre Completo', data.nombreCompleto, yPosition);
  yPosition = addField(doc, 'DNI', formatDNI(data.dni), yPosition);
  yPosition = addField(doc, 'Fecha de Nacimiento', new Date(data.fechaNacimiento).toLocaleDateString('es-AR'), yPosition);
  
  yPosition += 5;
  
  // Información de contacto
  yPosition = addSection(doc, 'INFORMACIÓN DE CONTACTO', yPosition);
  yPosition = addField(doc, 'Domicilio Completo', data.domicilioCompleto, yPosition, true);
  yPosition = addField(doc, 'Código Postal', data.codigoPostal, yPosition);
  yPosition = addField(doc, 'Teléfono Principal', formatPhone(data.telefonoPrincipal), yPosition);
  yPosition = addField(doc, 'Titular del Teléfono', data.telefonoTitular, yPosition);
  yPosition = addField(doc, 'Correo Electrónico', data.correoElectronico, yPosition);
  
  yPosition += 5;
  
  // Información del servicio
  yPosition = addSection(doc, 'INFORMACIÓN DEL SERVICIO', yPosition);
  yPosition = addField(doc, 'Método de Pago', data.metodoPago.toUpperCase(), yPosition);
  yPosition = addField(doc, 'Kit Contratado', data.kitContratado, yPosition, true);
  
  if (data.otros) {
    yPosition += 5;
    yPosition = addSection(doc, 'OBSERVACIONES', yPosition);
    yPosition = addField(doc, 'Otros', data.otros, yPosition, true);
  }
  
  // Footer
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setTextColor(128, 128, 128);
  doc.setFontSize(8);
  doc.text('Este documento fue generado automáticamente por el Sistema de Clientes ADT', 
           PDF_CONFIG.margins.left, pageHeight - 15);
  doc.text(`Generado el ${currentDate} - Página 1`, 
           PDF_CONFIG.margins.left, pageHeight - 10);
  
  // Descargar el PDF
  doc.save(`ADT-Cliente-${data.nombreCompleto.replace(/\s+/g, '-')}-${currentDate}.pdf`);
};

// Generar PDF para formulario Movistar
export const generateMovistarPDF = (data: MovistarFormData): void => {
  const doc = new jsPDF(PDF_CONFIG.orientation, PDF_CONFIG.unit, PDF_CONFIG.format);
  const currentDate = new Date().toLocaleDateString('es-AR');
  
  let yPosition = addPDFHeader(doc, 'Formulario de Cliente Movistar', 'movistar', currentDate);
  
  // Información del cliente
  yPosition = addSection(doc, 'INFORMACIÓN DEL CLIENTE', yPosition);
  yPosition = addField(doc, 'Nombres', data.nombres, yPosition);
  yPosition = addField(doc, 'Apellidos', data.apellidos, yPosition);
  yPosition = addField(doc, 'Documento', formatDNI(data.documento), yPosition);
  yPosition = addField(doc, 'Fecha de Nacimiento', new Date(data.fechaNacimiento).toLocaleDateString('es-AR'), yPosition);
  
  yPosition += 5;
  
  // Información de dirección
  yPosition = addSection(doc, 'DIRECCIÓN', yPosition);
  yPosition = addField(doc, 'Calle', `${data.nombreCalle} ${data.numeroCalle}`, yPosition);
  if (data.entreCalles) {
    yPosition = addField(doc, 'Entre Calles', data.entreCalles, yPosition);
  }
  yPosition = addField(doc, 'Localidad', data.localidad, yPosition);
  yPosition = addField(doc, 'Provincia', data.provincia, yPosition);
  if (data.referencias) {
    yPosition = addField(doc, 'Referencias', data.referencias, yPosition, true);
  }
  
  yPosition += 5;
  
  // Información de contacto
  yPosition = addSection(doc, 'CONTACTO', yPosition);
  yPosition = addField(doc, 'Teléfono 1', formatPhone(data.telefono1), yPosition);
  if (data.telefono2) {
    yPosition = addField(doc, 'Teléfono 2', formatPhone(data.telefono2), yPosition);
  }
  if (data.totalizacion) {
    yPosition = addField(doc, 'Totalización', data.totalizacion, yPosition);
  }
  yPosition = addField(doc, 'Email', data.email, yPosition);
  
  yPosition += 5;
  
  // Información del servicio
  yPosition = addSection(doc, 'SERVICIO CONTRATADO', yPosition);
  yPosition = addField(doc, 'Promoción', data.promocion, yPosition);
  yPosition = addField(doc, 'Cantidad de Decos', data.decos, yPosition);
  
  yPosition += 5;
  
  // Información bancaria
  yPosition = addSection(doc, 'INFORMACIÓN BANCARIA', yPosition);
  yPosition = addField(doc, 'Dígitos del Banco', data.digitosBanco, yPosition);
  yPosition = addField(doc, 'Banco', data.banco, yPosition);
  yPosition = addField(doc, 'Titular', data.titular, yPosition);
  yPosition = addField(doc, 'Tipo de Tarjeta', data.tipoTarjeta === 'TC' ? 'Tarjeta de Crédito' : 'Tarjeta de Débito', yPosition);
  
  if (data.comentarios) {
    yPosition += 5;
    yPosition = addSection(doc, 'COMENTARIOS', yPosition);
    yPosition = addField(doc, 'Comentarios', data.comentarios, yPosition, true);
  }
  
  // Footer
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setTextColor(128, 128, 128);
  doc.setFontSize(8);
  doc.text('Este documento fue generado automáticamente por el Sistema de Clientes Movistar', 
           PDF_CONFIG.margins.left, pageHeight - 15);
  doc.text(`Generado el ${currentDate} - Página 1`, 
           PDF_CONFIG.margins.left, pageHeight - 10);
  
  // Descargar el PDF
  doc.save(`Movistar-Cliente-${data.nombres}-${data.apellidos}-${currentDate}.pdf`);
};

// Función genérica para generar PDF según el tipo
export const generatePDF = (data: ADTFormData | MovistarFormData, type: 'adt' | 'movistar'): void => {
  try {
    if (type === 'adt') {
      generateADTPDF(data as ADTFormData);
    } else {
      generateMovistarPDF(data as MovistarFormData);
    }
  } catch (error) {
    console.error('Error generando PDF:', error);
    throw new Error('No se pudo generar el PDF. Por favor, inténtalo de nuevo.');
  }
};
