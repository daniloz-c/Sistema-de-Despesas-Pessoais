const express = require('express');
const expensesRoute = require('./routes/expensesRoute');

const app = express();
app.use(express.json());

app.use('/expenses', expensesRoute);

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});