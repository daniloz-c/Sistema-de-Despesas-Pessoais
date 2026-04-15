const Expense = require('../models/expenseModel');
const { get } = require('../routes/expensesRoute');
const ExpenseView = require('../view/expenseView');

module.exports = {
    getAll(req, res){
        let expenses = Expense.getAll();
        const { category } = req.query;

        if (category) {
            expenses = expenses.filter(e => e.category === category);
        }
        res.json(
            ExpenseView.showExpenses(expenses)
        )
    },

    getById(req, res){
        const expense = Expense.getById(req.params.id);
        if (!expense){
            return res
                .status(404)
                .json(ExpenseView.error('Despesa não encontrada'));
        }

        res.json(
            ExpenseView.showExpense(expense)
        )
    },

    create(req, res){
        const { title, amount, date } = req.body;

        if (!title)
            return res
                .status(400)
                .json(ExpenseView.error('Título é obrigatório'));
        if (amount <= 0)
            return res
                .status(400)
                .json(ExpenseView.error('Quantidade deve ser maior que zero'));
        if (new Date(date) > new Date())
            return res
                .status(400)
                .json(ExpenseView.error('Data não pode estar no futuro'));

        const expense = Expense.create(req.body);

        res
            .status(201)
            .json(ExpenseView.created(expense));
    },

    update(req, res){
        const expense = Expense.update(req.params.id, req.body);
        if (!expense){
            return res
                .status(404)
                .json(ExpenseView.error('Despesa não encontrada'));
        }
        res.json(
            ExpenseView.showExpense(expense)
        )
    },
    delete(req, res){
        const deleted = Expense.delete(req.params.id);
        if (!deleted){
            return res
                .status(404)
                .json(ExpenseView.error('Despesa não encontrada'));
        }

        res.json({
            message: 'Despesa deletada com sucesso',
        })
    }
    
}