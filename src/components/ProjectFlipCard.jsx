import React from 'react';
import './ProjectFlipCard.css';

// O componente recebe os dados do projeto
function ProjectFlipCard({ title, imageUrl, description, link }) {
  return (
    // 1. O contêiner principal que define o tamanho e a perspectiva 3D
    <div className="flip-card">
      
      {/* 2. O contêiner interno que faz a rotação */}
      <div className="flip-card-inner">
        
        {/* FRENTE do Cartão (O Conteúdo Visível por padrão) */}
        <div className="flip-card-front">
          <img src={imageUrl} alt={title} className="project-image" />
          <h3 className="project-title">{title}</h3>
          <p className="click-hint">Passe o mouse para ver detalhes</p>
        </div>
        
        {/* VERSO do Cartão (O Conteúdo Revelado após o giro) */}
        <div className="flip-card-back">
          <h4 className="back-title">Detalhes do Projeto</h4>
          <p className="project-description">{description}</p>
          <a href={link} target="_blank" rel="noopener noreferrer" className="project-link">
            Ver Projeto &rarr;
          </a>
        </div>
        
      </div>
    </div>
  );
}

export default ProjectFlipCard;