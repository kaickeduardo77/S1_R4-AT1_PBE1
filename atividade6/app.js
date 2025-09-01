const express = require('express');
const app = express();
const PORT = 8081;

app.get('/imc', (req, res) => {
    const peso = parseFloat(req.query.peso);
    const altura = parseFloat(req.query.altura);

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        return res.status(400).send("Erro: informe peso e altura válidos (números positivos).");
    }

    const imc = peso / (altura * altura);
    let classificacao;

    if (imc < 18.5) {
        classificacao = "Baixo peso";
    } else if (imc >= 18.5 && imc < 25) {
        classificacao = "Peso normal";
    } else if (imc >= 25 && imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc >= 30 && imc < 37) {
        classificacao = "Obesidade";
    } else {
        
    }

    res.status(200).send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
