const express = require('express');
const fs = require('fs');

const app = express();
app.use(express.json());

const PORT = 3000;

// Función para leer datos del archivo JSON
function leerDatos() {
    const data = fs.readFileSync('db.json');
    return JSON.parse(data);
}

// Función para guardar datos en el archivo JSON
function guardarDatos(data) {
    fs.writeFileSync('db.json', JSON.stringify(data, null, 2));
}

// Endpoint para listar empleados
app.get('/api/empleados', (req, res) => {
    const data = leerDatos();
    res.json(data.empleados);
});

// Endpoint para crear empleado
app.post('/api/empleados', (req, res) => {
    const data = leerDatos();
    const nuevoEmpleado = req.body;
    data.empleados.push(nuevoEmpleado);
    guardarDatos(data);
    res.json(nuevoEmpleado);
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
// Endpoint para eliminar empleado por id
app.delete('/api/empleados/:id', (req, res) => {
    const data = leerDatos();
    const id = parseInt(req.params.id);

    const empleadosFiltrados = data.empleados.filter(emp => emp.id !== id);

    if (empleadosFiltrados.length === data.empleados.length) {
        return res.status(404).json({ mensaje: "Empleado no encontrado" });
    }

    data.empleados = empleadosFiltrados;
    guardarDatos(data);

    res.json({ mensaje: "Empleado eliminado correctamente" });
});
// Endpoint para registrar ingreso o salida
app.post('/api/registros', (req, res) => {
    const data = leerDatos();
    const nuevoRegistro = req.body;

    // Validar que el empleado exista
    const empleadoExiste = data.empleados.find(emp => emp.id === nuevoRegistro.empleadoId);

    if (!empleadoExiste) {
        return res.status(404).json({ mensaje: "Empleado no existe" });
    }

    data.registros.push(nuevoRegistro);
    guardarDatos(data);

    res.json(nuevoRegistro);
});

// Listar todos los registros
app.get('/api/registros', (req, res) => {
    const data = leerDatos();
    res.json(data.registros);
});

// Listar registros por empleado
app.get('/api/registros/:empleadoId', (req, res) => {
    const data = leerDatos();
    const empleadoId = parseInt(req.params.empleadoId);

    const registrosEmpleado = data.registros.filter(r => r.empleadoId === empleadoId);

    res.json(registrosEmpleado);
});