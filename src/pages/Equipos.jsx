import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Equipos = () => {
  const [equipos, setEquipos] = useState([]);
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevasCopas, setNuevasCopas] = useState('');
  const navigate = useNavigate();

  const cargarEquipos = async () => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }
    try {
      const response = await axios.get('http://localhost:8080/api/equipos', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEquipos(response.data);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    }
  };

  useEffect(() => {
    cargarEquipos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  const handleCrear = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:8080/api/equipos', {
        nombre: nuevoNombre,
        copas: parseInt(nuevasCopas)
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNuevoNombre('');
      setNuevasCopas('');
      cargarEquipos();
    } catch (error) {
      console.error(error);
      alert('Error al inscribir el equipo.');
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Seguro que querés dar de baja este equipo?')) return;
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`http://localhost:8080/api/equipos/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      cargarEquipos();
    } catch (error) {
      console.error(error);
      alert('Error al intentar eliminar.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Gestión de Equipos</h2>
        <button onClick={handleLogout} style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Cerrar Sesión</button>
      </div>

      <div style={{ backgroundColor: '#f3e5f5', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
        <h3>Inscribir Equipo</h3>
        <form onSubmit={handleCrear} style={{ display: 'flex', gap: '10px' }}>
          <input type="text" placeholder="Nombre del Equipo" value={nuevoNombre} onChange={(e) => setNuevoNombre(e.target.value)} required style={{ padding: '8px', flex: 1 }} />
          <input type="number" placeholder="Cantidad de Copas" value={nuevasCopas} onChange={(e) => setNuevasCopas(e.target.value)} required style={{ padding: '8px', flex: 1 }} />
          <button type="submit" style={{ padding: '8px 15px', backgroundColor: '#6200ea', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Inscribir</button>
        </form>
      </div>
      
      <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#f4f4f4' }}>
            <th style={{ border: '1px solid #ddd', padding: '12px' }}>ID</th>
            <th style={{ border: '1px solid #ddd', padding: '12px' }}>Equipo</th>
            <th style={{ border: '1px solid #ddd', padding: '12px' }}>Copas</th>
            <th style={{ border: '1px solid #ddd', padding: '12px' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {equipos.length > 0 ? (
            equipos.map((equipo) => (
              <tr key={equipo.id}>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>{equipo.id}</td>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>{equipo.nombre}</td>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>{equipo.copas}</td>
                <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'center' }}>
                  <button onClick={() => handleEliminar(equipo.id)} style={{ padding: '5px 10px', backgroundColor: '#ff4d4f', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>Baja</button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="4" style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'center' }}>No hay equipos inscriptos.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Equipos;