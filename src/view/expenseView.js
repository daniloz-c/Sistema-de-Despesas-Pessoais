module.exports = {
    showExpense(expense){
        return {
            id: expense.id,
            title: expense.title,
            amount: expense.amount,
            date: expense.date,
            description: expense.description,
        }
    },
    showExpenses(expenses){
        return expenses.map(expense =>({
            id: expense.id,
            title: expense.title,
            amount: expense.amount,
            date: expense.date,
            description: expense.description,
        }))
    },
    created(expense){
        return {
            message: 'despesa criada com sucesso',
            expense: this.showExpense(expense)
        }
    },
    error(message){
        return {
            error: message
        }
    }
}