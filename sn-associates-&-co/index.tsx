import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

import { authService } from './services/authService';

import { HelmetProvider } from 'react-helmet-async';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);

const hideLoader = () => {
  const loader = document.getElementById('initial-loader');
  if (loader) {
    loader.style.opacity = '0';
    setTimeout(() => loader.remove(), 500);
  }
};

// Hydrate auth synchronously before rendering app avoiding UI flashes
authService.initializeAuth()
  .catch(err => console.error("Auth initialization failed:", err))
  .finally(() => {
    root.render(
      <React.StrictMode>
        <HelmetProvider>
          <App />
        </HelmetProvider>
      </React.StrictMode>
    );
    // Hide loader after React takes over
    hideLoader();
  });