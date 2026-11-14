import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './app/App';
import './styles/globals.css';

const rootElement = document.getElementById('root');
const appTree = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
if (rootElement.hasChildNodes()) hydrateRoot(rootElement, appTree);
else createRoot(rootElement).render(appTree);

