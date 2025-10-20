import EstruturaBase from "../../components/EstruturaBase/EstruturaBase";
import "./Style-MeuPerfil.css";

function MeuPerfil() {
  return (
    <EstruturaBase>
      <div className="container-meuPerfil">
        <h2 className="titulo-meuPerfil">Meu Perfil</h2>
        <div className="info-meuPerfil">
          <div className="foto-e-nome">
            <img src="https://rounder.pics/assets/img/ui/square-image.webp" alt="foto-perfil" className="foto-perfil" />
          </div>
          <div className="detalhes-usuario">
            <p className="labelInfo">Nome</p>
            <p className="infoUser">xxxxxxxx</p>
          </div>

          <div className="detalhes-usuario">
            <p className="labelInfo">Email</p>
            <p className="infoUser">xxxxxxxx</p>
          </div>

          <div className="detalhes-usuario">
            <p className="labelInfo">Número da OAB</p>
            <p className="infoUser">xxxxxxxx</p>
          </div>

        </div>
        <div className="btn-controles">
          <button className="btn-perfil">Adicionar foto</button>
          <button className="btn-perfil">Mudar a senha</button>
          <button className="btn-salvarAlteracoes">Salvar Alterações</button>
        </div>
      </div>
    </EstruturaBase>
  );
}

export default MeuPerfil;
