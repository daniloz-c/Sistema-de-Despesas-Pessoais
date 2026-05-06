const Expense = require('../models/expenseModel');
const ExpenseView = require('../view/expenseView');

module.exports = {
    async getAll(req, res) {
        try {
            const { category } = req.query;
            const where = category ? { category } : {};

            const expenses = await Expense.findAll({ where });
            res.json(ExpenseView.showExpenses(expenses));
        } catch (error) {
            res
                .status(500)
                .json(ExpenseView.error('Erro ao buscar as despesas'))
        }
    },

    async getById(req, res) {
        try {
            const expense = await Expense.findByPk(req.params.id);
            if (!expense) {
                return res
                    .status(404)
                    .json(ExpenseView.error('Despesa não encontrada'));
            }

            res.json(ExpenseView.showExpense(expense)
            )
        } catch (error) {
            res
                .status(500)
                .json(ExpenseView.error('Erro ao buscar a despesa'))
        }
    },

    async create(req, res) {
        try {
            const { title, amount, date } = req.body;

            if (!title) {
                return res
                    .status(400)
                    .json(ExpenseView.error('Título é obrigatório'));
            }
            if (amount <= 0) {
                return res
                    .status(400)
                    .json(ExpenseView.error('Quantidade deve ser maior que zero'));
            }
            if (new Date(date) > new Date()) {
                return res
                    .status(400)
                    .json(ExpenseView.error('Data não pode estar no futuro'));
            }

            const expense = await Expense.create(req.body);

            res
                .status(201)
                .json(ExpenseView.created(expense));
        } catch (error) {
            res
                .status(500)
                .json(ExpenseView.error('Erro ao criar a despesa'))
        }
    },

    async update(req, res) {
        try {
            const expense = await Expense.findByPk(req.params.id);
            if (!expense) {
                return res
                    .status(404)
                    .json(ExpenseView.error('Despesa não encontrada'));
            }

            await expense.update(req.body);
            res.json(
                ExpenseView.showExpense(expense)
            )
        } catch (error) {
            res
                .status(500)
                .json(ExpenseView.error('Erro ao atualizar a despesa'))
        }
    },

    async delete(req, res) {
        try {
            const expense = await Expense.findByPk(req.params.id);
            if (!expense) {
                return res
                    .status(404)
                    .json(ExpenseView.error('Despesa não encontrada'));
            }
            await expense.destroy();
            res.json(
                ExpenseView.deleted()
            )
        } catch (error) {
            res
                .status(500)
                .json(ExpenseView.error('Erro ao deletar a despesa'))
        }
    }
}