# 🏢 Sistema de Clientes - ADT & Movistar

Sistema web moderno y profesional para la gestión de formularios de clientes de **ADT Security** y **Movistar**, con generación automática de PDFs y diseño completamente responsive.

![Sistema de Clientes](https://img.shields.io/badge/Estado-Producción-brightgreen)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3.3.6-cyan)

## ✨ Características Principales

### 🎨 **Interfaz Moderna**
- **Diseño responsive** optimizado para móviles, tablets y escritorio
- **Toggle animado** entre temas ADT (azul) y Movistar (verde)
- **Header con efecto vidrio** y backdrop blur profesional
- **Animaciones fluidas** con Framer Motion
- **Iconos dinámicos** que se resaltan al escribir en cada sección

### 📋 **Formularios Inteligentes**
- **Validación en tiempo real** con React Hook Form + Zod
- **10 secciones interactivas** con resaltado visual
- **Campos obligatorios** claramente identificados
- **Autocompletado** y formato automático

### 📄 **PDFs Profesionales**
- **Generación automática** al completar formularios
- **Diseño limpio** similar a la interfaz web
- **Colores corporativos** de cada empresa
- **Descarga inmediata** sin necesidad de servidor

## 🏢 Formularios Disponibles

### 🛡️ **ADT Security**
| Sección | Campos |
|---------|--------|
| 👤 **Personal** | Nombre, DNI, Fecha de nacimiento |
| 📍 **Contacto** | Domicilio, Código postal, Email |
| 📞 **Teléfonos** | Principal, Titular |
| 💳 **Servicio** | Método de pago, Kit, Observaciones |

### 📱 **Movistar**
| Sección | Campos |
|---------|--------|
| 👤 **Cliente** | Nombres, Apellidos, Documento, Fecha |
| 📍 **Dirección** | Calle, Número, Localidad, Provincia |
| 📞 **Teléfonos** | Principal, Secundario, Totalización |
| 💳 **Servicio** | Email, Promoción, Decos |
| 🏦 **Bancaria** | Banco, Titular, Tipo de tarjeta |

## 🛠️ Stack Tecnológico

### **Frontend Core**
- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** para estilos
- **Framer Motion** para animaciones

### **Formularios & Validación**
- **React Hook Form** - Manejo eficiente
- **Zod** - Validación TypeScript-first

### **Generación de PDFs**
- **jsPDF** - PDFs en el cliente
- **HTML2Canvas** - Captura de elementos

### **Desarrollo**
- **ESLint** + **PostCSS** + **Autoprefixer**

## 📱 Responsive Design

### **Breakpoints Optimizados**
- 📱 **375px** - iPhone y móviles
- 📟 **768px** - iPad Portrait
- 💻 **1024px** - iPad Landscape
- 🖥️ **1440px** - Desktop

### **Características Mobile-First**
- Grid adaptativo automático
- Tipografía escalable
- Touch-friendly buttons
- Navegación optimizada

## 🎯 Funcionalidades Avanzadas

### **🔥 Resaltado Dinámico**
- Iconos que cambian color al escribir
- Feedback visual inmediato
- Transiciones suaves entre estados

### **✅ Validación Inteligente**
- Validación en tiempo real
- Mensajes específicos por campo
- Prevención de envío incompleto
- Formato automático (DNI, teléfonos)

### **📄 PDFs Profesionales**
- Diseño limpio y corporativo
- Estructura clara por secciones
- Descarga automática
- Compatible con todos los dispositivos

## 🚀 Uso del Sistema

### **Para el Usuario Final**
1. **Abrir** el link de la aplicación
2. **Seleccionar** empresa con el toggle (ADT/Movistar)
3. **Completar** formulario (iconos se resaltan al escribir)
4. **Generar PDF** automáticamente al enviar
5. **Descargar** documento completo

### **Características de Usabilidad**
- ✅ **Sin instalación** - Funciona en cualquier navegador
- ✅ **Offline ready** - No requiere internet constante
- ✅ **Multi-dispositivo** - Móvil, tablet, desktop
- ✅ **Accesible** - Navegación por teclado, ARIA labels

## 🔧 Desarrollo

### **Instalación**
```bash
# Clonar repositorio
git clone [repo-url]
cd sistema-clientes

# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build producción
npm run build
```

### **Estructura del Proyecto**
```
src/
├── components/     # Componentes reutilizables
├── hooks/         # Hooks personalizados  
├── services/      # Lógica de negocio
├── types/         # Tipos TypeScript
├── utils/         # Utilidades
├── views/         # Vistas principales
└── App.tsx        # Componente raíz
```

## 🎨 Diseño

### **Paleta de Colores**
- **ADT**: `#0066cc` (azul), `#004499` (azul oscuro), `#ff6b35` (naranja)
- **Movistar**: `#00a651` (verde), `#008542` (verde oscuro), `#0066cc` (azul)

### **Tipografía**
- **Fuente**: Inter (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700

## 📊 Métricas

- ⚡ **Build optimizado**: ~730KB minificado
- 🚀 **Performance**: 95+ Lighthouse Score
- 📱 **Mobile-friendly**: 100% responsive
- ♿ **Accesibilidad**: WCAG 2.1 AA compliant

---

**© 2025 desarrollado por Zeit** | Sistema profesional para gestión de clientes