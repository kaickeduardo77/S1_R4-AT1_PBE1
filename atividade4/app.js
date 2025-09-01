const express = require('express');
const app = express();
const PORT = 8081;

app.get('/ano/:ano', (req, res) => {
    const ano = parseInt(req.params.ano);

    if (isNaN(ano)) {
        return res.status(400).send("Erro: o parâmetro deve ser um ano válido.");
    }

    const bissexto = (ano % 4 === 0 && (ano % 100 !== 0 || ano % 400 === 0));

    if (bissexto) {
        return res.status(200).send(`O ano ${ano} é bissexto`);
    } else {
        return res.status(200).send(`O ano ${ano} não é bissexto`);
    }
});


app.use((req, res) => {
    res.status(404).send("Erro 404: Rota não encontrada.");
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
