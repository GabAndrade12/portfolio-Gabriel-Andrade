import React from "react";
import './ProjectCard.css';

// Estamos desestruturando para pegar { title, description, imageUrl}
function ProjectCard({ title, description, imageUrl, repoUrl, demoUrl }){

    const displayImage = imageUrl ? imageUrl : "https://via.placeholder.com/300x200?text=Meu+Projeto";

    return (
        <div className="project-card">
            <div className="porject-image-container">
                <img src={displayImage} alt={`Screenshot do projeto ${title}`} 
                className="project-image"
                />
            </div>

            <div className="project-content">
                <h3 className="project-title">{title}</h3>
                <p className="project-description">{description}</p>

                {/* Só aparece se o 'repoUrl' for fornecido */}
                <div className="project-links">
                    {repoUrl && (
                        <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="project-link">GitHub
                    </a>
                    )}

                    {/* Só aparece se o 'demoUrl' for fornecido */}
                    {demoUrl && (
                        <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="project-link demo">Ver Demo</a>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProjectCard;