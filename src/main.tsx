import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { MOBILE_ONLY } from './config';
import './styles/index.css';

if (MOBILE_ONLY) document.documentElement.classList.add('mobile-only');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Mobile build: on larger screens this layer scrolls inside the phone column (see index.css) */}
    {MOBILE_ONLY ? (
      <div className="mobile-scroll">
        <App />
      </div>
    ) : (
      <App />
    )}
  </StrictMode>,
);
