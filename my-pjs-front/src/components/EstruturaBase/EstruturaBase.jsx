import SideBar from "../SideBar/SideBar";
import NavBar from "../NavBar/NavBar";
import TituloPjs from "../TituloPjs/TituloPjs";
// import useWindowSize from "../../hooks/useWindowSize";
import AvisoResponsivo from "../../pages/AvisoResponsivo/AvisoResponsivo";
import "./Style-EstruturaBase.css";

function EstruturaBase({children}) {
  // const { width } = useWindowSize();

  return (
    <>
      {/* {width < 1330 ? (
        <AvisoResponsivo />
      ) : ( */}
        <>
          <div className="tituloEstruturaBase">
            <TituloPjs />
          </div>
          <div className="bodyEstruturaBase">
            <NavBar />
            <SideBar />

            <div className="containerChildren">
            {children}
            </div>
          </div>
        </>
      {/* )} */}
    </>
  );
}

export default EstruturaBase;
