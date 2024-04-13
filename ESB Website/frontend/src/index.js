import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { SensorContextProvider } from './context/SensorContext';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <SensorContextProvider>
      <App />
    </SensorContextProvider>
  </React.StrictMode>
);


