import React from 'react';
import ReactDOM from 'react-dom/client';
import StorefrontDesignSystem from './components/common/StorefrontDesignSystem';
import './storefront-system.css';
import './index.css';

// Entry for the standalone design-system.html (see scripts/export-design-system.mjs).
// The storefront bundle (src/main.jsx) does not import this file.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <StorefrontDesignSystem />
  </React.StrictMode>
);
