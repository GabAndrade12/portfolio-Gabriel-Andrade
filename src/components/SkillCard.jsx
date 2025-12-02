import React from 'react';
import './SkillCard.css';

// O componente agora recebe iconPath
function SkillCard({ name, iconPath, color }) {
  return (
    <div className="skill-card">
        {/* Usamos o color para o fundo do wrapper */}
        <div className="skill-icon-wrapper" style={{ backgroundColor: color }}>
            {/* NOVO: Usamos a tag <img> com o iconPath */}
            <img src={iconPath} alt={`${name} Icon`} className="skill-icon-img" />
        </div>
        <p className="skill-name">{name}</p>
    </div>
  );
}

export default SkillCard;