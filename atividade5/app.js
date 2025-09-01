const express = require('express');
const app = express();
const PORT = 8081;

app.get('/saudacao/:nome', (req, res) => {
    const nome = req.params.nome;
    const hora = parseInt(req.query.hora);

    // Valida se hora é número
    if (isNaN(hora) || hora < 0 || hora > 23) {
        return res.status(400).send("Erro: informe a hora como número entre 0 e 23.");
    }

    let saudacao;

    if (hora >= 0 && hora < 12) {
        saudacao = "Bom dia";
    } else if (hora >= 12 && hora < 18) {
        saudacao = "Boa tarde";
    } else {
        saudacao = "Boa noite";
    }

    res.status(200).send(`${saudacao}, ${nome}!`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
