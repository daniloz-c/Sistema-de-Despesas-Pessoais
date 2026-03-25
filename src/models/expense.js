class Expense{
    constructor({ id, title, amount, date, description, createdAt}){
        this.id = id;
        this.title = title;
        this.amount = amount;
        this.date = date;
        this.description = description;
        this.createdAt = createdAt;
    }
}

module.exports = Expense;