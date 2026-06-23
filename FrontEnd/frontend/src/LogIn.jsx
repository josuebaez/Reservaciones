import { useState } from 'react';

function Login({ onLogin, onRegisterClick }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = btoa(`${username}:${password}`);
    localStorage.setItem('authToken', token);
    localStorage.setItem('username', username);
    onLogin(username);
  };

  return (
    <div style={{ padding: '50px', maxWidth: '400px', margin: 'auto' }}>
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Usuario: </label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Contraseña: </label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 15px', cursor: 'pointer' }}>Entrar</button>
      </form>
      <hr style={{ margin: '20px 0' }} />
      <p>¿No tienes cuenta?</p>
      <button onClick={onRegisterClick} style={{ padding: '10px 15px', cursor: 'pointer', background: '#28a745', color: 'white', border: 'none' }}>
        Crear nuevo usuario
      </button>
    </div>
  );
}

export default Login;