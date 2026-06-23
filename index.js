const express = require('express');
const app = express();
// Usa el puerto que asigne el hosting, o el 3000 si estás en local
const port = process.env.PORT || 3000;

// Ruta principal
app.get('/', (req, res) => {
    res.send(`
        <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
            <h1 style="color: red;">Página de prueba para caer</h1>
            <p>Servidor listo. Inicia el ataque en JMeter.</p>
        </div>
    `);
});

app.listen(port, () => {
    console.log(`Servidor de prueba encendido en el puerto ${port}`);
});