const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let pacientes = [];

// Obtener lista de pacientes
app.get('/pacientes', (req, res) => {
  res.json(pacientes);
});

// Registrar un nuevo paciente
app.post('/pacientes', (req, res) => {
  const nuevoPaciente = req.body;
  pacientes.push(nuevoPaciente);
  res.status(201).json(nuevoPaciente);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
