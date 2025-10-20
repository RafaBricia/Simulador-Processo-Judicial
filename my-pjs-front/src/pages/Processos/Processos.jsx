import "./Style-Processos.css";
import EstruturaBase from "../../components/EstruturaBase/EstruturaBase";

function Processos() {
  return (
    <EstruturaBase>
      <div className="bodyBuscarProcessos">
        <h2 className="titulo-BuscarProcessos">Processos</h2>

        <div className="filtrosBuscaProcessos">
          <div className="blocoBusca1">
            <label className="labelBuscarProcessos">Buscar por processo:</label>
            <input
              className="inputBuscarProcessos"
              type="text"
              name="buscarProcessos"
              id="buscarProcessos"
              placeholder="Buscar processos..."
            />
          </div>

          <div className="blocoBusca2">
            <label className="labelBuscarProcessos">Data Inicial:</label>
            <input
              className="inputBuscarProcessos"
              placeholder="Data Inicial"
              type="date"
              name="inputBuscaDataInicial"
              id="inputBuscaDataInicial"
            />
          </div>

          <div className="blocoBusca3">
            <label className="labelBuscarProcessos">Data Final:</label>
            <input
              className="inputBuscarProcessos"
              type="date"
              name="inputBuscaDataFinal"
              id="inputBuscaDataFinal"
            />
          </div>

          <div className="blocoBusca4">
            <button className="btnBuscarProcessos" type="submit">
              Buscar
            </button>
          </div>
        </div>

        <div className="tabelaDetalhesProcessos">
          {/* Tabela de detalhes dos processos será implementada aqui */}
          <div className="colunasTabelaProcessos">
            
          </div>
          <div className="linhasTabelaProcessos">
            {/* Linhas da tabela serão populadas aqui */}
          </div>
        </div>
      </div>
    </EstruturaBase>
  );
}

export default Processos;
