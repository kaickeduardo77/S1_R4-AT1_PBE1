const express = require('express');
const app = express();
const PORT = 8081;


app.get(["/adicao/:numUm/:numDois", "/adicao"], (req, res) => {
    // Pega números da rota ou da query string
    const numUm = parseFloat(req.params.numUm || req.query.numUm);
    const numDois = parseFloat(req.params.numDois || req.query.numDois);

    if (isNaN(numUm) || isNaN(numDois)) {
        return res.status(400).send("Erro: insira apenas números válidos.");
    }

    let resultado = numUm + numDois;
    res.status(200).send(`Resultado da adicao: ${resultado}`);
});


app.get(["/subtracao/:numUm/:numDois", "/subtracao"], (req, res) => {
    const numUm = parseFloat(req.params.numUm || req.query.numUm);
    const numDois = parseFloat(req.params.numDois || req.query.numDois);

    if (isNaN(numUm) || isNaN(numDois)) {
        return res.status(400).send("Erro: insira apenas números válidos.");
    }

    let resultado = numUm - numDois;
    res.status(200).send(`Resultado da subtracao: ${resultado}`);
});


app.get(["/multiplicacao/:numUm/:numDois", "/multiplicacao"], (req, res) => {
    const numUm = parseFloat(req.params.numUm || req.query.numUm);
    const numDois = parseFloat(req.params.numDois || req.query.numDois);

    if (isNaN(numUm) || isNaN(numDois)) {
        return res.status(400).send("Erro: insira apenas números válidos.");
    }

    let resultado = numUm * numDois;
    res.status(200).send(`Resultado da multiplicacao: ${resultado}`);
});


app.get(["/divisao/:numUm/:numDois", "/divisao"], (req, res) => {
    const numUm = parseFloat(req.params.numUm || req.query.numUm);
    const numDois = parseFloat(req.params.numDois || req.query.numDois);

    if (isNaN(numUm) || isNaN(numDois)) {
        return res.status(400).send("Erro: insira apenas números válidos.");
    }

    if (numDois === 0) {
        return res.status(400).send("Erro: nao é possivel dividir por zero!");
    }

    let resultado = numUm / numDois;
    res.status(200).send(`Resultado da divisao: ${resultado}`);
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

