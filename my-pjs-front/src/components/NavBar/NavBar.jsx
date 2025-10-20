import { IoIosInformationCircle } from "react-icons/io";
import { FaBell } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

import "./Style-NavBar.css";

const NavBar = () =>{

    const navigate = useNavigate();
    return(
        <div className="navBar">
           
           <div className="filtroPesquisa">
                <input type="text" placeholder="Pesquisar por processos..." />
                <button><FaMagnifyingGlass className="icon-navbar"/></button>
           </div>

           <div className="config-perfil">
                <IoIosInformationCircle className="icon-info-perfil"/>
                <FaBell className="icon-bell-perfil"/>
                <div className="container-minhaConta">
                    <img src="/perfil.png" alt="perfil" className="img-perfil"/>
                    <div className="container-img">
                        <p className="nome-funcionario">nomeDoFuncionario</p>
                        <button onClick={() => {navigate('/Perfil')}} className="btn-minhaConta">Minha conta</button>
                    </div>
                </div>
           </div>

        </div>
    )
}

export default NavBar;