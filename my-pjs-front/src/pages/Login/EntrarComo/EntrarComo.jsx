import { useNavigate } from 'react-router-dom';
import './Style-EntrarComo.css';

function EntrarComo() {
  const navigate = useNavigate(); 

  return (
    <div className='body-EntrarComo'>
      <div className="EntrarComo">

        <h1 className='titulo'>Entrar Como</h1>
        <p className="info-EntrarComo">colocar o nome da empresa aqui</p>

      
        <div className="btn-Entrar">
          <button className='btn-login' onClick={()=> {navigate('/login/funcionario')}}>Funcionário</button>
          <button className='btn-login' onClick={()=> {navigate('/login/aluno')}}>Estudante</button>
        </div>

        <div className="btn-EntrarComo">
          <button className='btn-info'> <a href="mailto:rafaelaayres.projects@gmail.com">Fale Conosco</a></button>
        </div>
      </div>
    </div>
  );
}

export default EntrarComo;
