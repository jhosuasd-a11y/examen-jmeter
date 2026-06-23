const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    // El "Cuello de botella" - Operación súper pesada de CPU
    let calculoPesado = 0;
    for (let i = 0; i < 500000000; i++) {
        calculoPesado += i;
    }
    
    res.send(`
        <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
            <h1 style="color: red;">Página de prueba para caer</h1>
            <p>Operación procesada. Resultado: ${calculoPesado}</p>
        </div>
    `);
});

app.listen(port, () => {
    console.log(`Servidor de prueba encendido en el puerto ${port}`);
});
