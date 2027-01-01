import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ToastProvider } from './components/ToastContext';
import { SectionErrorBoundary } from './components/SectionErrorBoundary';
import './styles/app.css';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Ignora em ambientes sem suporte a SW
    });
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ToastProvider>
      <SectionErrorBoundary label="o aplicativo">
        <App />
      </SectionErrorBoundary>
    </ToastProvider>
  </React.StrictMode>
);
