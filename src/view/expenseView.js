module.exports = {
    showExpense(expense) {
        return {
            id: expense.id,
            title: expense.title,
            amount: expense.amount,
            date: expense.date,
            description: expense.description,
            category: expense.category,
            description: expense.description,
            createdAt: expense.createdAt,
            updatedAt: expense.updatedAt
        }
    },
    showExpenses(expenses) {
        return expenses.map(expense => ({
            id: expense.id,
            title: expense.title,
            amount: expense.amount,
            date: expense.date,
            description: expense.description,
        }))
    },
    created(expense) {
        return {
            message: 'despesa criada com sucesso',
            expense: this.showExpense(expense)
        }
    },

    updated(expense) {
        return {
            message: 'Despesa atualizada com sucesso',
            expense: this.showExpense(expense)
        };
    },

    deleted() {
        return {
            message: 'Despesa deletada com sucesso'
        };
    },

    error(message) {
        return {
            error: message
        }
    }
}