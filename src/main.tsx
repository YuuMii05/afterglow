import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { MOBILE_ONLY } from './config';
import './styles/index.css';

if (MOBILE_ONLY) document.documentElement.classList.add('mobile-only');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
