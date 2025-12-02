import React from 'react';
import './Footer.css';

function Footer(){
    const currentYear = new Date().getFullYear();

    return(
        <footer className='footer'> 
            <div className="footer-content">
                <p>
                    &copy; {currentYear} Gabriel Andrade. Todos os direitos reservados.
                </p>
                <p className='footer-tech'>
                    Desenvolvido com <strong>React</strong> e <strong>Vite</strong>
                </p>
            </div>
        </footer>
    )
}

export default Footer;