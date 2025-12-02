import React from 'react';
import './Navbar.css';
import myLogo from '../assets/logo_png.png'; 

function Navbar() {
  return (
    
    <header className="navbar-header">  
      
      <a href="#home" className="navbar-logo-link">
          <img src={myLogo} alt="Logo de Perfil" className="navbar-logo-img" />
      </a>

      <ul className="navbar-links">
        <li><a href="#sobre">Sobre</a></li>
        <li><a href="#projetos">Projetos</a></li>
        <li><a href="#contato">Contato</a></li>
      </ul>

    </header>
  );
}

export default Navbar;