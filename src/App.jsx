import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Equipos from './pages/Equipos'; // Cambiamos Usuarios por Equipos

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/equipos" element={<Equipos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;