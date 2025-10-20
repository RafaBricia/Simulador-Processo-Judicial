import EstruturaBase from "../../components/EstruturaBase/EstruturaBase";
import "./Style-Home.css";

function Home() {
  return (
    <EstruturaBase>
      <div className="containerHome">
        <div className="cardGrande">
          <h3 className="cardTituloMensagens">Mensagens</h3>
          <div className="containerMensagens"></div>
        </div>

        <div className="cardPequeno">
          <h3 className="cardTituloPrazos">Prazos</h3>

          <div className="containerPrazos"></div>
        </div>

        <div className="cardGrande">
          <h3 className="cardTituloNovosProcessos">Novos Processos</h3>

          <div className="containerNovosProcessos"></div>
        </div>
        
        <div className="cardPequeno">
          <h3 className="cardTituloDesafios">Desafios</h3>

          <div className="containerDesafios"></div>
        </div>
      </div>
    </EstruturaBase>
  );
}

export default Home;
