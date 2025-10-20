import { TbError404 } from "react-icons/tb";
import "./Style-AvisoResponsivo.css";

function AvisoResponsivo() {
  return (
    <div className="bodyAvisoResponsivo">
      <div className="titulo-avisoResponsivo">
        <div className="container-tituloPJS-responsivo">
          <div className="barraTitulo-responsivo"></div>
          <div className="context-tituloPJS-responsivo">
            <h1 className="tituloPJS-responsivo">PJ-S</h1>
            <h3 className="subtituloPJS-responsivo">
              Processo Judicial Simulado
            </h3>
          </div>
        </div>
      </div>

      <h1 className="avisoPJS-titulo">Prezado(a) usuário(a),</h1>
      <p className="avisoPJS-paragrafo">
        O PJS (Simulador do Processo Judicial Eletrônico) foi desenvolvido com
        foco em proporcionar uma <b>experiência inicial e estável</b> com o
        ambiente de trabalho utilizado nos sistemas judiciais oficiais. Por esse
        motivo, o acesso a esta plataforma está disponível{" "}
        <b>exclusivamente por meio de computadores (desktops ou notebooks)</b>.
      </p>

      <p className="avisoPJS-paragrafo">
        <b>
          A utilização em dispositivos móveis, como celulares e tablets, pode
          comprometer o correto funcionamento de componentes essenciais
        </b>{" "}
        da aplicação, além de limitar a visualização adequada de documentos,
        interfaces e funcionalidades do sistema. Recomendamos, portanto, o uso
        de navegadores atualizados em um computador com resolução de tela
        adequada, a fim de garantir o desempenho esperado e uma experiência mais
        próxima do ambiente real do PJe. Agradecemos pela compreensão.
      </p>

      <TbError404 className="icon-responsivoErro"/>

    </div>
  );
}

export default AvisoResponsivo;
