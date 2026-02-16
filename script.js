let expenseTracker = {

  expenses: [],
  idCounter: 1,

  addExpense: function(title, amount, category) {
    let expense = {
      id: this.idCounter,
      title: title,
      amount: amount,
      category: category
    };

    this.idCounter++;
    this.expenses.push(expense);

    console.log("Добавлено:", expense);
  },

  printAllExpenses: function() {
    console.log("Все расходы:");

    this.expenses.forEach(function(expense) {
      console.log(
        expense.id,
        expense.title,
        expense.amount,
        expense.category
      );
    });
  },

  getTotalAmount: function() {
    let total = 0;

    this.expenses.forEach(function(expense) {
      total = total + expense.amount;
    });

    console.log("Всего потрачено:", total);
  },

  getExpensesByCategory: function(category) {
    let total = 0;

    console.log("Категория:", category);

    this.expenses.forEach(function(expense) {
      if (expense.category == category) {
        console.log(expense.title, expense.amount);
        total = total + expense.amount;
      }
    });

    console.log("Потрачено:", total);
  },

  findExpenseByTitle: function(text) {
    let found = false;

    this.expenses.forEach(function(expense) {
      if (expense.title.includes(text) && found == false) {
        console.log("Найдено:", expense);
        found = true;
      }
    });

    if (found == false) {
      console.log("Ничего не найдено");
    }
  },

  deleteExpenseById: function(id) {
    let index = -1;

    this.expenses.forEach(function(expense, i) {
      if (expense.id == id) {
        index = i;
      }
    });

    if (index != -1) {
      this.expenses.splice(index, 1);
      console.log("Удалено");
    } else {
      console.log("ID не найден");
    }
  },

  printStats: function() {
    let categories = {};

    this.expenses.forEach(function(expense) {
      let cat = expense.category;

      if (categories[cat] == undefined) {
        categories[cat] = 0;
      }

      categories[cat] = categories[cat] + expense.amount;
    });

    console.log("Статистика:");

    for (let key in categories) {
      console.log(key, categories[key]);
    }
  }

};

expenseTracker.addExpense("Хлеб", 50, "Еда");
expenseTracker.addExpense("Кофе", 120, "Еда");
expenseTracker.addExpense("Такси", 300, "Транспорт");

expenseTracker.printAllExpenses();
expenseTracker.getTotalAmount();
expenseTracker.getExpensesByCategory("Еда");
expenseTracker.findExpenseByTitle("Кофе");
expenseTracker.deleteExpenseById(2);
expenseTracker.printStats();
