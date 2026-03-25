const express = require('express');
const fs = require('fs');
const { v4:uuidv4 } = require('uuid');
const Expense = require('./models/expense');

const app = express();
app.use(express.json());

const DATA_PATH = './src/data/expenses.json';
 
// funções auxiliares
function readExpenses() {
    const data = fs.readFileSync(DATA_PATH);
    return JSON.parse(data);
}

function saveExpenses(expenses) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(expenses, null, 2));
}

// POST - criar despesa
app.post('/expenses', (req, res) => {
    const { title, amount, date, description, category } = req.body;

    // validações
    if (!title) return res.status(400).json({ error: 'Title is required' });
    if (amount <= 0) return res.status(400).json({ error: 'Amount must be > zero' });
    if (new Date(date) > new Date())
        return res.status(400).json({ error: 'Date cannot be in the future' })
    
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

    expenses.push(newExpense);
    saveExpenses(expenses);

    res.status(201).json(newExpense);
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
app.get('/expenses/:id', (req, res) => {
    const expenses = readExpenses();
    const expense = expenses.find(e => e.id === req.params.id);

    if (!expense) return res.status(404).json({ error: 'Expense not found' });

    res.json(expense);
});

// PUT - atualizar despesa
app.put('/expenses/:id', (req, res) => {
    const expenses = readExpenses();
    const index = expenses.findIndex(e => e.id === req.params.id);

    if (index === -1) 
        return res.status(404).json({ error: 'Expense not found' });

    const updated = { ...expenses[index], ...req.body };

    expenses[index] = updated;
    saveExpenses(expenses);

    res.json(updated);
});

// DELETE - remover despesa
app.delete('/expenses/:id', (req, res) => {
    let expenses = readExpenses();
    const exists = expenses.some(e => e.id === req.params.id);

    if(!exists)
        return res.status(404).json({ error: 'Expense not found' });

    expenses = expenses.filter(e => e.id !== req.params.id);
    saveExpenses(expenses);

    res.json({ message: 'Deleted succesfully' });
});

// total

app.get('/expenses/summary/total', (req, res) => {
    const expenses = readExpenses();
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    res.json({ total });
});

app.get('/expenses/summary/category', (req, res) => {
    const expenses = readExpenses();
    const summary = {};

    expenses.forEach(e => {
        if (!summary[e.category]) summary[e.category] = 0;
        summary[e.category] += e.amount;
    });

    res.json(summary);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});