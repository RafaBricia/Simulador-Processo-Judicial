import './Style-LoginRoot.css';

function LoginRoot() {
  return (
    <div className='body-login'>
      <div className="login-root">
        <h1 className='titulo'>Login</h1>
        <p className="info-login">Como empresa</p>

        <form action="" method="post">
          <label htmlFor="">Digite o código da sua empresa:</label>
          <input type="text" name="codigoEmpresa" placeholder='Digite aqui...' />
        </form>

        <div className="btn-login">
          <button className='btn-entrar' onClick={()=> {}}>Entrar</button>
          <div className="btn-EntrarComo">
            <button className='btn-info'> <a href="mailto:rafaelaayres.projects@gmail.com">Fale Conosco</a></button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginRoot;
