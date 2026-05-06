const express = require('express');
const sequelize = require('./data/database');
const expensesController = require('./controller/expenseController');

const app = express();
app.use(express.json());

// Rotas
app.get('/expenses', expensesController.getAll);
app.get('/expenses/:id', expensesController.getById);
app.post('/expenses', expensesController.create);
app.put('/expenses/:id', expensesController.update);
app.delete('/expenses/:id', expensesController.delete);

// Starta a aplicação com o banco
const startServer = async () => {
    try{
        await sequelize.authenticate();
        console.log('Conexão com o banco de dados estabelecida com sucesso.');

        await sequelize.sync({ force: false });
        console.log('Banco de dados sincronizado.');
        app.listen(3000, () => {
            console.log('Servidor rodando na porta 3000');
        });
    } catch (error) {
        console.error('Não foi possível conectar ao banco de dados:', error);
    }
}

startServer();