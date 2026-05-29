import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{
        duration: 4000,
        style: {
          background: '#464646',
          color: '#FFFDF0',
          borderRadius: '12px',
        },
      }} />
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
