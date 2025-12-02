import React from "react";
import './Hero.css';
import profilePic from '../assets/foto-perfil.jpeg'

function Hero(){
    return(
        <section id="home" className="hero-container">
            <div className="hero-content">
                <h1>Olá, eu sou o Gabriel Andrade</h1>
                <p className="hero-subtitle">
                    Desenvolvedor Full Stack focado em BackEnd 📊
                </p>
                <p className="hero-description">
                    Transformo ideias em códigos e projetos modernos e responsivos 👨‍💻
                </p>

                {/* Este link / Botão levará o usuário para a seção de Projetos */}
                <a href="#projetos" className="hero-button">
                    Veja meus projetos
                </a>
            </div>

            {/* Adicionar minha foto aqui */}

            <div className="hero-image">
                <img src={profilePic} alt="Foto de perfil de Gabriel Andrade" />
            </div>
        </section>
    )
}

export default Hero;