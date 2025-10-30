import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [pacientes, setPacientes] = useState([]);
  const [nuevoPaciente, setNuevoPaciente] = useState({
    nombre: '',
    telefono: '',
    tratamiento: '',
    observaciones: ''
  });

  // Cargar lista de pacientes al iniciar
  useEffect(() => {
    const obtenerPacientes = async () => {
      const res = await axios.get('http://localhost:5000/pacientes');
      setPacientes(res.data);
    };
    obtenerPacientes();
  }, []);

  // Registrar nuevo paciente
  const agregarPaciente = async () => {
    const res = await axios.post('http://localhost:5000/pacientes', nuevoPaciente);
    setPacientes([...pacientes, res.data]);
    setNuevoPaciente({ nombre: '', telefono: '', tratamiento: '', observaciones: '' });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Gestión de Pacientes - Sonrisa Perfecta</h1>

      <div>
        <input
          type="text"
          placeholder="Nombre completo"
          value={nuevoPaciente.nombre}
          onChange={(e) => setNuevoPaciente({ ...nuevoPaciente, nombre: e.target.value })}
        />
        <input
          type="text"
          placeholder="Teléfono de contacto"
          value={nuevoPaciente.telefono}
          onChange={(e) => setNuevoPaciente({ ...nuevoPaciente, telefono: e.target.value })}
        />
        <input
          type="text"
          placeholder="Tratamiento requerido"
          value={nuevoPaciente.tratamiento}
          onChange={(e) => setNuevoPaciente({ ...nuevoPaciente, tratamiento: e.target.value })}
        />
        <input
          type="text"
          placeholder="Observaciones adicionales"
          value={nuevoPaciente.observaciones}
          onChange={(e) => setNuevoPaciente({ ...nuevoPaciente, observaciones: e.target.value })}
        />
        <button onClick={agregarPaciente}>Registrar Paciente</button>
      </div>

      <h2>Pacientes Registrados</h2>
      <ul>
        {pacientes.map((p, i) => (
          <li key={i}>
            <strong>{p.nombre}</strong> - {p.telefono} - {p.tratamiento} - {p.observaciones}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
