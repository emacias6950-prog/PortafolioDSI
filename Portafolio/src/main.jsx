import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';
// Importar Bootstrap Icons
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';

// Importar la nueva imagen de perfil
import perfil from './assets/perfil/Perfil2.jpg';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App imagenPerfil={perfil} />
  </React.StrictMode>
);