import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

(window as unknown as { __SABORPRO_MOUNTED__?: boolean }).__SABORPRO_MOUNTED__ = true;

function mountApp() {
  const container = document.getElementById('root');
  if (container) {
    createRoot(container).render(<App />);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountApp, { once: true });
} else {
  mountApp();
}
