import { StrictMode } from 'react'
import 'leaflet/dist/leaflet.css'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Silence extension-related noise and tracker warnings
const originalWarn = console.warn;
console.warn = (...args) => {
  const msg = args[0]?.toString() || "";
  if (
    msg.includes('zybTrackerStatisticsAction') || 
    msg.includes('PC plat') || 
    msg.includes('React DevTools') ||
    msg.includes('willReadFrequently') ||
    msg.includes('Canvas2D')
  ) return;
  originalWarn.apply(console, args);
};

const originalError = console.error;
console.error = (...args) => {
  const msg = args[0]?.toString() || "";
  if (
    msg.includes('copilot') || 
    msg.includes('v[b] is not a function') || 
    msg.includes('PC plat') ||
    msg.includes('A listener indicated an asynchronous response') ||
    msg.includes('message channel closed')
  ) return;
  originalError.apply(console, args);
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
