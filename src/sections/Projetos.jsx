import React from 'react';
import './Projetos.css'; // O CSS da seção
import ProjectCard from '../components/ProjectCard'; // 1. IMPORTA O MOLDE

import imgProjeto1 from '../assets/geolocation.png'
import imgProjeto2 from '../assets/marcafy.jpeg'
import ProjectFlipCard from '../components/ProjectFlipCard';

const projetosData = [
  {
    title: 'MarcaFy',
    imageUrl: imgProjeto2,
    description: "Desenvolvimento de uma arquitetura de agendamento de alta performance, projetada para ser completamente agnóstica ao nicho de mercado. Diferente de soluções SaaS tradicionais rígidas, este sistema atua como um 'motor de regras de negócio', permitindo modelar fluxos de atendimento para qualquer cenário",
    link: 'https://github.com/Derickcsantos/saas-agendamento'
  },
  
  {
    title: 'Geolocalização',
    imageUrl: imgProjeto1,
    description: "Este projeto utiliza uma API do Google e Python para obter geolocalização, latitude e longitude com base no código postal a partir de uma tabela do Excel ou de um arquivo CSV, com essas informações salvas para você em outro arquivo CSV ou em qualquer outro formato.",
    link: 'https://github.com/GabAndrade12/GeoLocations_Google_API'
  },
];

function Projetos() {
  return (
    <section id='projetos' className='projetos-container'>
      <h2 className='projeetos-title'>Meus Projetos</h2>

      <div className="projetos-grid">
        {projetosData.map((projeto, index) => (
          <ProjectFlipCard
            key={index}
            title={projeto.title}
            imageUrl={projeto.imageUrl}
            description={projeto.description}
            link={projeto.link}
          />
        ))}
      </div>
    </section>
  );
}

export default Projetos;