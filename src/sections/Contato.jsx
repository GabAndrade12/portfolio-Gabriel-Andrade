import React from 'react';
import './Contato.css';

const email = 'g.andrade1907@gmail.com'

function Contato(){
    return (
        <section id="contato" className='contato-container'>
            <h2 className='contato-title'>Entre em contato</h2>

            <p className='Contato-description'>
                Estou sempre aberto a novas oportunidades e conexões.
                Se você gostou do meu trabalho ou tem alguma pergunta,
                não hesite em entrar em contato!
            </p>

            {/* Container para links / Botões */}
            <div className="contato-links">
                <a
                href="https://www.linkedin.com/in/gabriel-andrade-7182a2239/"
                target="_blank"
                rel='noopener noreferrer'
                className='contato-link linkedin'
                >
                LinkedIn
                </a>

                <a
                href="https://github.com/GabAndrade12"
                target="_blank"
                rel='noopener noreferrer'
                className='contato-link github'
                >
                GitHub
                </a>

                <a
                href={`mailto:${email}?subject=Proposta de colaboração`}
                target='_blank'
                rel='noopener noreferrer'
                className='contato-link email'
                >
                Enviar E-mail
                </a>
            </div>
        </section>
    );
}

export default Contato;