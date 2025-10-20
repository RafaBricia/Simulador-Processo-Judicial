import { FaHome } from "react-icons/fa";
import { IoMdAddCircleOutline } from "react-icons/io";
import { FaFolderOpen } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa";
import { IoPersonSharp } from "react-icons/io5";
import { RiSettings3Fill } from "react-icons/ri";
import { IoLogOut } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import "./Style-SideBar.css";

const SideBar = () => {
  const navigate = useNavigate();

  const items = [
    { icon: <FaHome />, label: "Home", path: "/Home" },
    { icon: <IoMdAddCircleOutline />, label: "Abrir Processo", path: "/AbrirProcesso" },
    { icon: <FaFolderOpen />, label: "Processos", path: "/processos" },
    { icon: <FaEnvelope />, label: "Mensagens", path: "/mensagens" },
    { icon: <IoPersonSharp />, label: "Networking", path: "/networking" },
    { icon: <RiSettings3Fill />, label: "Configurações", path: "/config" },
    { icon: <IoLogOut />, label: "Sair", path: "/logout" },
  ];

  return (
    <div className="sideBar">
      <img src="/logo.png" alt="logo" className="logo-sideBar" />

      <div className="sideBar-menu">
        {items.map((item, i) => (
          <div key={i} className="sideBar-item" onClick={() => navigate(item.path)}>
            <button className="btn-sideBar">{item.icon}</button>
            <span className="label">{item.label}</span>
          </div>
        ))}
      </div>

    </div>
  );
};

export default SideBar;
