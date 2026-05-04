import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AppProviders } from './context/AppProvider';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppProviders> {/* This "Magic Box" must wrap the App */}
      <App />
    </AppProviders>
  </React.StrictMode>
);