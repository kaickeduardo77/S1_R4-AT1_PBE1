const express = require('express');
const app = express();
const PORT = 8081;

app.get("/adicao/:numUm/:numDois", (req, res) => {
    const numUm = parseFloat(req.params.numUm);
    const numDois = parseFloat(req.params.numDois);
    let resultado = numUm + numDois;
    res.send(`Resultado da adicao: ${resultado}`);
});


app.get("/subtracao/:numUm/:numDois", (req, res) => {
    const numUm = parseFloat(req.params.numUm);
    const numDois = parseFloat(req.params.numDois);
    let resultado = numUm - numDois;
    res.send(`Resultado da subtracao: ${resultado}`);
});


app.get("/multiplicacao/:numUm/:numDois", (req, res) => {
    const numUm = parseFloat(req.params.numUm);
    const numDois = parseFloat(req.params.numDois);
    let resultado = numUm * numDois;
    res.send(`Resultado da multiplicacao: ${resultado}`);
});


app.get("/divisao/:numUm/:numDois", (req, res) => {
    const numUm = parseFloat(req.params.numUm);
    const numDois = parseFloat(req.params.numDois);

    if (numDois === 0) {
        return res.send("Erro: nao é possivel dividir por zero!");
    }

    let resultado = numUm / numDois;
    res.send(`Resultado da divisao: ${resultado}`);
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
