import { useState, useEffect } from 'react';

function Reservas({ username, userRole, onLogout }) {
  const [reservas, setReservas] = useState([]);
  const [habitaciones, setHabitaciones] = useState([]);
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');
  const [habitacionId, setHabitacionId] = useState('');

  const [editandoId, setEditandoId] = useState(null);
  const [nuevaFechaInicio, setNuevaFechaInicio] = useState('');
  const [nuevaFechaFin, setNuevaFechaFin] = useState('');

  // Estados para el formulario de ADMIN (Agregar habitación)
  const [mostrarFormHab, setMostrarFormHab] = useState(false);
  const [habNumero, setHabNumero] = useState('');
  const [habTipo, setHabTipo] = useState('SIMPLE');
  const [habPrecio, setHabPrecio] = useState('');

  const API_URL = 'http://localhost:8080/api';

  // --- VALIDACIÓN DE ROL ESTRICTA ---
  console.log("Rol recibido en Reservas:", userRole);
  // Comparamos exactamente con 'ROLE_ADMIN'
  const esAdmin = userRole === 'ROLE_ADMIN';

  const fetchData = async () => {
    const token = localStorage.getItem('authToken');
    const headers = { 'Authorization': `Basic ${token}` };

    try {
      const resHab = await fetch(`${API_URL}/habitaciones`, { headers });
      if (resHab.ok) setHabitaciones(await resHab.json());

      const resReservas = await fetch(`${API_URL}/reservaciones`, { headers });
      if (resReservas.ok) setReservas(await resReservas.json());
    } catch (err) {
      console.error('Error de conexión', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const crearReserva = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('authToken');
    try {
      const res = await fetch(`${API_URL}/reservaciones`, {
        method: 'POST',
        headers: { 'Authorization': `Basic ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ fechaInicio, fechaFin, habitacion: { id: parseInt(habitacionId) } })
      });
      if (res.ok) {
        alert('Reserva creada con éxito');
        setFechaInicio(''); setFechaFin(''); setHabitacionId('');
        fetchData();
      } else {
        alert('Error al crear la reserva: ' + await res.text());
      }
    } catch (err) { console.error(err); }
  };

  const cancelarReserva = async (id) => {
    const token = localStorage.getItem('authToken');
    try {
      await fetch(`${API_URL}/reservaciones/${id}/cancelar`, {
        method: 'PUT',
        headers: { 'Authorization': `Basic ${token}` }
      });
      fetchData();
    } catch (err) { console.error(err); }
  };

  const iniciarEdicion = (reserva) => {
    setEditandoId(reserva.id);
    setNuevaFechaInicio(reserva.fechaInicio);
    setNuevaFechaFin(reserva.fechaFin);
  };

  const guardarEdicion = async (id) => {
    const token = localStorage.getItem('authToken');
    try {
      const res = await fetch(`${API_URL}/reservaciones/${id}`, {
        method: 'PUT',
        headers: { 'Authorization': `Basic ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ fechaInicio: nuevaFechaInicio, fechaFin: nuevaFechaFin })
      });
      if (res.ok) {
        alert('Reserva actualizada');
        setEditandoId(null);
        fetchData();
      } else {
        alert('Error al reagendar: ' + await res.text());
      }
    } catch (err) { console.error(err); }
  };

  const crearHabitacion = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('authToken');
    try {
      const res = await fetch(`${API_URL}/habitaciones`, {
        method: 'POST',
        headers: { 'Authorization': `Basic ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          numero: habNumero, 
          tipo: habTipo, 
          precio: parseFloat(habPrecio), 
          estado: "DISPONIBLE" 
        })
      });
      if (res.ok) {
        alert('Habitación agregada con éxito');
        setHabNumero(''); setHabPrecio('');
        setMostrarFormHab(false);
        fetchData();
      } else {
        alert('Error al crear habitación: ' + await res.text());
      }
    } catch (err) { console.error(err); }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Panel de Reservaciones</h2>
        <div>
          <span>Bienvenido, <strong>{username}</strong> (Rol: {userRole}) | </span>
          <button onClick={onLogout} style={{ cursor: 'pointer' }}>Cerrar Sesión</button>
        </div>
      </div>

      {/* SECCIÓN PARA AGREGAR HABITACIÓN (SOLO VISIBLE SI esAdmin ES VERDADERO) */}
      {esAdmin && (
        <div style={{ marginTop: '20px', background: '#e3f2fd', padding: '15px', borderRadius: '8px', border: '1px solid #2196f3' }}>
          <h3>Panel de Administrador</h3>
          {!mostrarFormHab ? (
            <button onClick={() => setMostrarFormHab(true)} style={{ padding: '8px', background: '#2196f3', color: 'white', border: 'none', cursor: 'pointer' }}>
              + Agregar Nueva Habitación
            </button>
          ) : (
            <form onSubmit={crearHabitacion} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <input type="text" placeholder="Número (Ej: 103)" value={habNumero} onChange={(e) => setHabNumero(e.target.value)} required />
              <select value={habTipo} onChange={(e) => setHabTipo(e.target.value)}>
                <option value="SIMPLE">SIMPLE</option>
                <option value="DOBLE">DOBLE</option>
                <option value="SUITE">SUITE</option>
              </select>
              <input type="number" placeholder="Precio (Ej: 50.00)" step="0.01" value={habPrecio} onChange={(e) => setHabPrecio(e.target.value)} required />
              <button type="submit" style={{ background: 'green', color: 'white', border: 'none', padding: '8px', cursor: 'pointer' }}>Guardar Habitación</button>
              <button type="button" onClick={() => setMostrarFormHab(false)} style={{ border: '1px solid gray', padding: '8px', cursor: 'pointer' }}>Cancelar</button>
            </form>
          )}
        </div>
      )}

      <div style={{ display: 'flex', gap: '40px', marginTop: '30px' }}>
        <div style={{ flex: 1, background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
          <h3>Crear Nueva Reserva</h3>
          <form onSubmit={crearReserva}>
            <div style={{ marginBottom: '10px' }}>
              <label>Fecha Inicio: </label><br />
              <input type="date" value={fechaInicio} onChange={(e) => setFechaInicio(e.target.value)} required />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label>Fecha Fin: </label><br />
              <input type="date" value={fechaFin} onChange={(e) => setFechaFin(e.target.value)} required />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label>Habitación: </label><br />
              <select value={habitacionId} onChange={(e) => setHabitacionId(e.target.value)} required style={{ width: '100%', padding: '5px' }}>
                <option value="">Seleccione...</option>
                {habitaciones.map(h => (
                  <option key={h.id} value={h.id}>Hab {h.numero} - {h.tipo} (${h.precio})</option>
                ))}
              </select>
            </div>
            <button type="submit" style={{ padding: '10px', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>Reservar</button>
          </form>
        </div>

        <div style={{ flex: 2 }}>
          <h3>Lista de Reservaciones</h3>
          <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#eee' }}>
              <tr>
                <th>ID</th><th>Usuario</th><th>Habitación</th><th>Fecha Inicio</th><th>Fecha Fin</th><th>Estado</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {reservas.length === 0 ? (
                <tr><td colSpan="7" style={{ textAlign: 'center' }}>No hay reservas</td></tr>
              ) : (
                reservas.map(r => (
                  <tr key={r.id}>
                    <td>{r.id}</td>
                    <td>{r.usuario?.username}</td>
                    <td>{r.habitacion?.numero}</td>
                    <td>
                      {editandoId === r.id ? (
                        <input type="date" value={nuevaFechaInicio} onChange={(e) => setNuevaFechaInicio(e.target.value)} />
                      ) : r.fechaInicio}
                    </td>
                    <td>
                      {editandoId === r.id ? (
                        <input type="date" value={nuevaFechaFin} onChange={(e) => setNuevaFechaFin(e.target.value)} />
                      ) : r.fechaFin}
                    </td>
                    <td>{r.estado}</td>
                    <td>
                      {r.estado !== 'CANCELADA' && (
                        <>
                          {editandoId === r.id ? (
                            <>
                              <button onClick={() => guardarEdicion(r.id)} style={{ background: 'green', color: 'white', border: 'none', padding: '5px', marginRight: '5px', cursor: 'pointer' }}>Guardar</button>
                              <button onClick={() => setEditandoId(null)} style={{ border: '1px solid gray', padding: '5px', cursor: 'pointer' }}>Cancelar</button>
                            </>
                          ) : (
                            <>
                              <button onClick={() => iniciarEdicion(r)} style={{ background: 'orange', color: 'white', border: 'none', padding: '5px', marginRight: '5px', cursor: 'pointer' }}>Reagendar</button>
                              <button onClick={() => cancelarReserva(r.id)} style={{ background: 'red', color: 'white', border: 'none', padding: '5px', cursor: 'pointer' }}>Cancelar</button>
                            </>
                          )}
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reservas;