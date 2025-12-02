import React from 'react';
import './Sobre.css';
import SkillCard from '../components/SkillCard'; 

// 1. IMPORTAÇÃO DOS ÍCONES (Garanta que os nomes dos arquivos estão corretos!)
import reactIcon from '../assets/react.png';
import jsIcon from '../assets/javascript.png';
import htmlIcon from '../assets/html.png';
import cssIcon from '../assets/css.png';
import nodeIcon from '../assets/node.png'; // Use 'nodee.png' como fornecido
import nextJSIcon from '../assets/nextJs.png';
import mongoDBIcon from '../assets/mongodb.png';
import gitIcon from '../assets/git.png';
import githubIcon from '../assets/Github.png'; // Opcional, para incluir o ícone do GitHub
import pythonIcon from '../assets/python.png';

// 2. NOVA LISTA DE DADOS DE HABILIDADES com os caminhos dos ícones
const skillsData = [
  { name: 'React', iconPath: reactIcon },
  { name: 'Next.js',  iconPath: nextJSIcon },
  { name: 'JavaScript', iconPath: jsIcon },
  { name: 'HTML5',  iconPath: htmlIcon },
  { name: 'CSS3',  iconPath: cssIcon },
  { name: 'Node.js',  iconPath: nodeIcon },
  { name: 'MongoDB',  iconPath: mongoDBIcon },
  { name: 'Git',  iconPath: gitIcon },
  { name: 'GitHub', iconPath: githubIcon },
  { name: 'Python', iconPath: pythonIcon },
];

function Sobre() {
  return (
    <section id="sobre" className="sobre-container">
      <div className="sobre-content">
        <h2 className="sobre-title">Sobre Mim</h2>
        
        <p className="sobre-text">
          Olá! Meu nome é Gabriel Andrade e eu sou um desenvolvedor Full-Stack 
          focado em criar soluções web eficientes e escaláveis. 
          Minha jornada com tecnologias começou aos 7 anos quando eu desmontei meu primeiro computador e montei novamente, e depois disso fui só aprendendo e me apegando mais a programação e tecnologias novas.
          Estou sempre em busca de aprender novas tecnologias para entregar o melhor trabalho possível.
        </p>

        <h3 className="habilidades-title">Minhas Habilidades</h3>
        
        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <SkillCard 
              key={index} 
              name={skill.name} 
              color={skill.color}
              iconPath={skill.iconPath} 
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Sobre;