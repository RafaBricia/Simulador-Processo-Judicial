import './Style-LoginAluno.css';

function LoginAluno() {
  return (
    <div className='body-login-aluno'>
      <div className="login-aluno">

        <div className="container-login">

          <h1 className='titulo'>Login</h1>
          <p className="info-login-aluno">Estudante</p>

        </div>

        <form action="" method="post">
          <label htmlFor="">Digite sua matrícula:</label>
          <input type="number" name="matricula" placeholder='Digite aqui...' />

          <label htmlFor="">Digite sua senha:</label>
          <input type="password" name="senhaAluno" placeholder='Digite aqui...' />
        </form>

        <div className="btn-login-aluno">
          <button className='btn-entrar' onClick={()=> {}}>Entrar</button>
          <div className="btn-EntrarComo">
            <button className='btn-info'> <a href="mailto:rafaelaayres.projects@gmail.com">Fale Conosco</a></button>
          </div>
         </div>
      </div>
    </div>
  );
}

export default LoginAluno;
