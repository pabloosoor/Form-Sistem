import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// Configuración de la aplicación
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se pudo encontrar el elemento root');
}

const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
