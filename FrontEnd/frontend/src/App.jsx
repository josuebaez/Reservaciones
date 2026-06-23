import { useState, useEffect } from 'react';
import Login from './Login';
import Reservas from './Reservas';
import Registro from './Registro'; // <--- AÑADE ESTA LÍNEA


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [userRole, setUserRole] = useState(''); // Nuevo estado para el rol
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('username');
    const role = localStorage.getItem('userRole');
    if (token && user) {
      setIsLoggedIn(true);
      setUsername(user);
      setUserRole(role);
    }
  }, []);

  const handleLogin = async (user) => {
    setIsLoggedIn(true);
    setUsername(user);
    setShowRegister(false);

    // Preguntamos al backend qué rol tiene este usuario
    const token = localStorage.getItem('authToken');
    try {
      const res = await fetch('http://localhost:8080/api/auth/rol', {
        headers: { 'Authorization': `Basic ${token}` }
      });
      if (res.ok) {
        const role = await res.text();
        localStorage.setItem('userRole', role);
        setUserRole(role);
      }
    } catch (err) {
      console.error("Error al obtener rol", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('username');
    localStorage.removeItem('userRole');
    setIsLoggedIn(false);
    setUsername('');
    setUserRole('');
  };

  const goToRegister = () => setShowRegister(true);
  const goToLogin = () => setShowRegister(false);

  return (
    <div>
      {isLoggedIn ? (
        <Reservas username={username} userRole={userRole} onLogout={handleLogout} />
      ) : showRegister ? (
        <Registro onRegistroExitoso={goToLogin} onCancelar={goToLogin} />
      ) : (
        <Login onLogin={handleLogin} onRegisterClick={goToRegister} />
      )}
    </div>
  );
}

export default App;