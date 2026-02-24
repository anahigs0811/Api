const express = require('express');
const app = express();
const morgan = require('morgan');
const cors = require('cors');

// Configuración del servidor
app.set('port', process.env.PORT || 3000);
app.set('json spaces', 2);

// Middlewares
app.use(morgan('dev'));
app.use(express.json());
app.use(cors());

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        message: "API de Figuras Geométricas funcionando correctamente"
    });
});

// ================= OPERACIONES BÁSICAS =================

// SUMA
app.post('/sumar', (req, res) => {
    const { num1, num2 } = req.body;

    if (num1 === undefined || num2 === undefined) {
        return res.status(400).json({ error: 'Faltan números para sumar' });
    }

    const resultado = num1 + num2;
    res.json({ resultado });
});

// RESTA
app.post('/restar', (req, res) => {
    const { num1, num2 } = req.body;

    if (num1 === undefined || num2 === undefined) {
        return res.status(400).json({ error: 'Faltan números para restar' });
    }

    const resultado = num1 - num2;
    res.json({ resultado });
});

// MULTIPLICACIÓN
app.post('/multiplicar', (req, res) => {
    const { num1, num2 } = req.body;

    if (num1 === undefined || num2 === undefined) {
        return res.status(400).json({ error: 'Faltan números para multiplicar' });
    }

    const resultado = num1 * num2;
    res.json({ resultado });
});
// Área del cuadrado
app.post('/area-cuadrado', (req, res) => {
    const { lado } = req.body;

    if (lado === undefined) {
        return res.status(400).json({ error: 'Falta el lado' });
    }

    const area = lado * lado;
    res.json({ area });
});

// Perímetro del cuadrado
app.post('/perimetro-cuadrado', (req, res) => {
    const { lado } = req.body;

    if (lado === undefined) {
        return res.status(400).json({ error: 'Falta el lado' });
    }

    const perimetro = 4 * lado;
    res.json({ perimetro });
});

// Área del triángulo
app.post('/area-triangulo', (req, res) => {
    const { base, altura } = req.body;

    if (base === undefined || altura === undefined) {
        return res.status(400).json({ error: 'Falta base o altura' });
    }

    const area = (base * altura) / 2;
    res.json({ area });
});

// Perímetro del triángulo
app.post('/perimetro-triangulo', (req, res) => {
    const { lado1, lado2, lado3 } = req.body;

    if (lado1 === undefined || lado2 === undefined || lado3 === undefined) {
        return res.status(400).json({ error: 'Faltan lados del triángulo' });
    }

    const perimetro = lado1 + lado2 + lado3;
    res.json({ perimetro });
});


// Área del círculo
app.post('/area-circulo', (req, res) => {
    const { radio } = req.body;

    if (radio === undefined) {
        return res.status(400).json({ error: 'Falta el radio' });
    }

    const area = Math.PI * radio * radio;
    res.json({ area });
});

// Perímetro del círculo
app.post('/perimetro-circulo', (req, res) => {
    const { radio } = req.body;

    if (radio === undefined) {
        return res.status(400).json({ error: 'Falta el radio' });
    }

    const perimetro = 2 * Math.PI * radio;
    res.json({ perimetro });
});


app.listen(app.get('port'), () => {
    console.log("Servidor corriendo en puerto", app.get('port'));
});
