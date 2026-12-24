import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './app/App';
import { loadAnalytics } from './lib/analytics/trackEvent';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

loadAnalytics();
