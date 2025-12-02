// 1. Importar o CSS Global
import './index.css';

// 2. Importar os componentes e seções
import Navbar from './components/Navbar';
import Footer from './components/Footer';
// import Footer from './components/Footer';
import Hero from './sections/Hero';
import Sobre from './sections/Sobre';
import Projetos from './sections/Projetos';
import Contato from './sections/Contato';

function App(){
  // O 'return' é o que será renderizado (mostrado) na tela
  return(
    // Usamos <> (Fragment) para agrupar múltiplos elementos
    <>
    <Navbar />

    <main>
      <Hero />

      <Sobre/>

      <Projetos />
      
      <Contato/>
      {/* Quando estiverem prontos, vamos colocar eles aqui: */}
      {/* <Hero /> */}
      {/* <Sobre /> */} 
      {/* <Projetos /> */}
     
    </main>

    <Footer />
    </>
  );
}

// Exportamos o App para o 'main.jsx' poder usá-lo
export default App;