import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LoginRoot from "./pages/Login/LoginRoot/LoginRoot";
import LoginFuncionario from "./pages/Login/LoginFuncionario/LoginFuncionario";
import LoginAluno from "./pages/Login/LoginAluno/LoginAluno";
import Home from "./pages/Home/Home";
import AbrirProcesso from "./pages/AbrirProcesso/AbrirProcesso";
import EntrarComo from "./pages/Login/EntrarComo/EntrarComo";
import Processos from "./pages/Processos/Processos";
import Configuracoes from "./pages/Configuracoes/Configuracoes";
import Networking from "./pages/Networking/Networking";
import Mensagens from "./pages/Mensagens/Mensagens";
import MeuPerfil from "./pages/MeuPerfil/MeuPerfil";

import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Rota principal - redireciona para login */}
          <Route path="/" element={<Navigate to="/entrarComo" replace />} />

          <Route path="/login/empresa" element={<LoginRoot />} />

          <Route path="/login/aluno" element={<LoginAluno />} />

          <Route path="/login/funcionario" element={<LoginFuncionario />} />

          <Route path="/perfil" element={<MeuPerfil />} />

          <Route path="/entrarComo" element={<EntrarComo />} />

          <Route path="/home" element={<Home />} />


          <Route path="/AbrirProcesso" element={<AbrirProcesso />} />

          <Route path="/processos" element={<Processos />} />

          <Route path="/config" element={<Configuracoes />} />

          <Route path="/networking" element={<Networking />} />

          <Route path="/mensagens" element={<Mensagens />} />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;
