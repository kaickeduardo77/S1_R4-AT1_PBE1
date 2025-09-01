const express = require('express');
const app = express();
const PORT = 8081;

app.get('/operacao/:tipo', (req, res) => {
    const tipo = req.params.tipo; 
    const numUm = parseFloat(req.query.numUm);
    const numDois = parseFloat(req.query.numDois);

    if (isNaN(numUm) || isNaN(numDois)) {
        return res.status(400).send("Erro: os parâmetros numUm e numDois devem ser números.");
    }

    let resultado;

    if (tipo === 'soma') {
        resultado = numUm + numDois;
    } else if (tipo === 'subtracao') {
        resultado = numUm - numDois;
    } else if (tipo === 'multiplicacao') {
        resultado = numUm * numDois;
    } else if (tipo === 'divisao') {
        if (numDois === 0) return res.status(400).send("Erro: divisão por zero não é permitida.");
        resultado = numUm / numDois;
    } else {
        return res.status(400).send("Operação inválida. Use: soma, subtracao, multiplicacao ou divisao.");
    }

    
    res.status(200).send(`Resultado: ${resultado}`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
