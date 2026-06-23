import { useState } from 'react';

function Registro({ onRegistroExitoso, onCancelar }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [exito, setExito] = useState(''); // Nuevo estado para el mensaje de éxito

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setExito('');

    try {
      const res = await fetch('http://localhost:8080/api/auth/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (res.ok) {
        // Mostramos el mensaje en pantalla en lugar de usar alert()
        setExito('¡Usuario creado con éxito! Redirigiendo al login...');
        // Esperamos 2 segundos (2000 ms) y luego regresamos al login
        setTimeout(() => {
          onRegistroExitoso();
        }, 2000);
      } else {
        const data = await res.text();
        setError(data);
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    }
  };

  return (
    <div style={{ padding: '50px', maxWidth: '400px', margin: 'auto' }}>
      <h2>Registrar Nuevo Usuario</h2>
      
      {/* Mostrar mensaje de error en rojo */}
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}
      {/* Mostrar mensaje de éxito en verde */}
      {exito && <p style={{ color: 'green', fontWeight: 'bold' }}>{exito}</p>}
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Nuevo Usuario: </label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Nueva Contraseña: </label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 15px', cursor: 'pointer', background: '#28a745', color: 'white', border: 'none' }}>Registrar</button>
        <button type="button" onClick={onCancelar} style={{ padding: '10px 15px', marginLeft: '10px', cursor: 'pointer' }}>Cancelar</button>
      </form>
      <p style={{ marginTop: '20px', color: 'gray' }}>Se asignará automáticamente el rol de USUARIO.</p>
    </div>
  );
}

export default Registro;