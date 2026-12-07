import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './storefront-system.css';
import './index.css';

const isDesignSystemPreview = import.meta.env.DEV && window.location.pathname === '/design-system';
const DesignSystemPreview = isDesignSystemPreview
  ? React.lazy(() => import('./components/common/StorefrontDesignSystem'))
  : null;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {DesignSystemPreview ? (
      <React.Suspense fallback={null}>
        <DesignSystemPreview />
      </React.Suspense>
    ) : <App />}
  </React.StrictMode>
);
