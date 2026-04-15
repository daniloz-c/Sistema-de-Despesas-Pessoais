const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const DATA_PATH = './src/data/expenses.json';

function readExpenses() {
    const data = fs.readFileSync(DATA_PATH);
    return JSON.parse(data);
}

function saveExpenses(expenses) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(expenses, null, 2));
}


class Expense{
    static getAll(){
        return readExpenses();
    }

    static getById(id){
        const expenses = readExpenses();
        return expenses.find(expense => expense.id === id);
    }

    static create(data){
        const expenses = readExpenses();
        const newExpense = {
            id: uuidv4(),
            title: data.title,
            amount: data.amount,
            date: data.date,
            description: data.description,
            category: data.category,
            createdAt: new Date()
        };
        expenses.push(newExpense);
        saveExpenses(expenses);
        return newExpense;
    }

    static update(id, data){
        const expenses = readExpenses();
        const index = expenses.findIndex(expense => expense.id === id);

        if (index === -1) return null;

        expenses[index] = {
            ...expenses[index],
            ...data
        }

        saveExpenses(expenses);
        return expenses[index];
    }

    static delete(id){
        const expenses = readExpenses();
        const index = expenses.findIndex(expense => expense.id === id);

        if (index === -1) return false;
        expenses.splice(index, 1);
        saveExpenses(expenses);
        return true;
    }
}

module.exports = Expense;