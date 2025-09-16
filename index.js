

const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const lembretes = {};
contador = 0;

app.use(bodyParser.json());
// lista lembretes
app.get('/lembretes', (req, res) => {
    res.send(lembretes);
});

// cria lembretes
app.put('/lembretes', (req, res) => {
    contador++;
    const {texto} = req.body;
    lembretes[contador] = {contador, texto};
    res.status(201).send(lembretes[contador]);
});

app.listen(4000, () => {
  console.log('Lembretes, porta 4000');
});