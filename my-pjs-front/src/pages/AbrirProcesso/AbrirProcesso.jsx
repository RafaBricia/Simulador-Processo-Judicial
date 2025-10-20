import "./Style-AbrirProcesso.css"
import EstruturaBase from "../../components/EstruturaBase/EstruturaBase";

function AbrirProcesso(){
    return(
        <EstruturaBase>
            <div className="bodyAbrirProcesso">
                <h2 className="titulo-AbrirProcesso">Abrir Processo</h2>
                    <form className="formularioAbrirProcesso">
                        <div className="blocoInfo1">
                            <label className="labelAbrirProcesso" htmlFor="nomeProcess">Processo:</label>
                            <input type="text" name="nomeProcesso" id="nomeProcesso" placeholder="Digite o nome do processo aqui..."/>

                            <label className="labelAbrirProcesso" htmlFor="tipoProcesso">Tipo de Processo:</label>
                            <select className="selectAbrirProcesso" id="tipoProcesso" name="tipoProcesso">
                                <option value="">Selecione o tipo</option>
                            </select>
                        </div>

                        <div className="blocoInfo2">
                            <label htmlFor="labelNomeJuizResponsavel">Juiz Responsável:</label>
                            <select className="selectAbrirProcesso" id="juizResponsavel" name="juizResponsavel">
                                <option value="">Selecione o Juiz Responsável</option>
                            </select>

                            <label className="labelAbrirProcesso" htmlFor="statusProcessos">Status do Processo:</label>
                            <select className="selectAbrirProcesso" id="statusProcessos" name="statusProcessos">
                                <option value="">Selecione o status</option>
                            </select>
                        </div>

                        <div className="blocoInfo3">
                            <label htmlFor="labelDataInicialAbrirProcesso:">Data Inicial:</label>
                            <input type="date" name="DataInicialAbrirProcesso" id="DataInicialAbrirProcesso"/>

                            <label className="labelAbrirProcesso" htmlFor="descricaoProcesso">Descrição do Processo:</label>
                            <textarea className="textareaAbrirProcesso" name="descricaoProcesso" id="descricaoProcesso" cols="30" rows="10" placeholder="Descreva o processo aqui..."></textarea>
                        </div>

                        <div className="blocoInfo4">
                            <label htmlFor="labelDataFinalAbrirProcesso:">Data Final:</label>
                            <input type="date" name="DataFinalAbrirProcesso" id="DataFinalAbrirProcesso" />
                            
                            <button className="btnAbrirProcesso" type="submit">Abrir Processo</button>
                        </div>
                    </form>
            </div>
        </EstruturaBase>
    )
}

export default AbrirProcesso;