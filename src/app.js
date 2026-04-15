/* const express = require('express');
const fs = require('fs');
const { v4:uuidv4 } = require('uuid');
const Expense = require('./models/expenseModel');

const app = express(); // inicia o express/cria a aplicação
app.use(express.json());

const DATA_PATH = './src/data/expenses.json'; // caminho do arquivo dos dados json
 
// funções auxiliares
function readExpenses() {
    const data = fs.readFileSync(DATA_PATH);
    return JSON.parse(data); /s/ converte o conteúdo para js
}

function saveExpenses(expenses) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(expenses, null, 2)); // stringify transforma objeto em texto
    }

// POST - criar despesa
app.post('/expenses', (req, res) => { // cria o rota da despesa
    const { title, amount, date, description, category } = req.body;

    // validações
    if (!title) return res.status(400).json({ error: 'Título é obrigatório' }); // validação do título que é obrigatório
    if (amount <= 0) return res.status(400).json({ error: 'Quantidade deve ser maior que zero' }); // valor deve ser positivo
    if (new Date(date) > new Date()) // data não pode ser futura
        return res.status(400).json({ error: 'Data não pode estar no futuro' })
    
    const expenses = readExpenses();

    const newExpense = new Expense({
        id: uuidv4(),
        title,
        amount,
        category,
        date,
        description,
        createdAt: new Date()
    });

    expenses.push(newExpense); // salva 
    saveExpenses(expenses);

    res.status(201).json(newExpense); // confirmação da criação da despesa
});

// GET - listar despesas
app.get('/expenses', (req, res) => {
    let expenses = readExpenses();
    const { category } = req.query;

    if (category) {
        expenses = expenses.filter(e => e.category === category);
    }

    res.json(expenses);
});

// GET - buscar por ID
app.get('/expenses/:id', (req, res) => { // rota do id da despesa
    const expenses = readExpenses();
    const expense = expenses.find(e => e.id === req.params.id);

    if (!expense) return res.status(404).json({ error: 'Despesa não encontrada' });

    res.json(expense);
});

// PUT - atualizar despesa
app.put('/expenses/:id', (req, res) => {
    const expenses = readExpenses();
    const index = expenses.findIndex(e => e.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Despesa não encontrada',
            id: req.params.id
        });
    }
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
}); */